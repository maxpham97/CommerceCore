import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateAddressDto } from './dto/create-address.dto.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { EnsureUserDto } from './dto/ensure-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.users.create(dto);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.users.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, dto: UpdateUserDto) {
    return this.users.update(id, dto);
  }

  @Post(':id/addresses')
  addAddress(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateAddressDto,
  ) {
    return this.users.addAddress(id, dto);
  }

  @Get(':id/addresses')
  listAddresses(@Param('id', ParseUUIDPipe) id: string) {
    return this.users.listAddresses(id);
  }

  @Post('ensure')
  ensure(@Body() dto: EnsureUserDto) {
    return this.users.ensure(dto);
  }
}
