import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './product.entity.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
  ) {}

  create(dto: CreateProductDto) {
    return this.repo.save(
      this.repo.create({ ...dto, price: String(dto.price) }),
    );
  }

  findAll(categoryId?: string) {
    return this.repo.find({
      where: categoryId ? { categoryId } : {},
      order: { createdAt: 'ASC' },
    });
  }

  async findOne(id: string) {
    const product = await this.repo.findOneBy({ id });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    const { price, ...rest } = dto;
    Object.assign(product, rest);
    if (price !== undefined) product.price = String(price);
    return this.repo.save(product);
  }
}
