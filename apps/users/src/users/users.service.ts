import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'node:crypto';
import { DataSource, Repository } from 'typeorm';
import { Address } from './address.entity.js';
import { CreateAddressDto } from './dto/create-address.dto.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { EnsureUserDto } from './dto/ensure-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Address) private readonly addresses: Repository<Address>,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateUserDto) {
    try {
      return await this.users.save(
        this.users.create({
          ...dto,
          id: dto.id ?? randomUUID(),
          phone: dto.phone ?? null,
        }),
      );
    } catch (e) {
      if ((e as { code?: string }).code === '23505') {
        throw new ConflictException(
          'User with this id or email already exists',
        );
      }
      throw e;
    }
  }

  async findOne(id: string) {
    const user = await this.users.findOne({
      where: { id },
      relations: { addresses: true },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.users.save(user);
  }

  async addAddress(userId: string, dto: CreateAddressDto) {
    await this.findOne(userId);
    return this.dataSource.transaction(async (m) => {
      if (dto.isDefault) {
        await m.update(Address, { userId }, { isDefault: true });
      }
      return m.save(m.create(Address, { ...dto, userId }));
    });
  }

  async listAddresses(userId: string) {
    await this.findOne(userId);
    return this.addresses.find({ where: { userId } });
  }

  async ensure(dto: EnsureUserDto) {
    const existing = this.users.findOne({
      where: { id: dto.id },
      relations: { addresses: true },
    });

    if (existing) return existing;

    await this.users
      .createQueryBuilder()
      .insert()
      .values({
        id: dto.id,
        email: dto.email,
        fullName: dto.fullName,
        phone: null,
      })
      .orIgnore()
      .execute();

    return this.findOne(dto.id);
  }
}
