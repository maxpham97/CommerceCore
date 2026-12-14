import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { Roles, RolesGuard } from '../auth/roles.js';
import { ProxyService } from '../proxy/proxy.service.js';

@Controller('api')
export class CatalogController {
  private readonly base: string;

  constructor(
    private readonly proxy: ProxyService,
    config: ConfigService,
  ) {
    this.base = config.getOrThrow<string>('CATALOG_URL');
  }

  @Get('categories')
  categories() {
    return this.proxy.request(this.base, '/categories');
  }

  @Get('products')
  products(@Query('categoryId') categoryId?: string) {
    const qs = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : '';
    return this.proxy.request(this.base, `/products${qs}`);
  }

  @Get('products/:id')
  product(@Param('id', ParseUUIDPipe) id: string) {
    return this.proxy.request(this.base, `/products/${id}`);
  }

  @Post('categories')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  createCategory(@Body() body: unknown) {
    return this.proxy.request(this.base, '/categories', { method: 'POST', body });
  }

  @Post('products')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  createProduct(@Body() body: unknown) {
    return this.proxy.request(this.base, '/products', { method: 'POST', body });
  }

  @Patch('products/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  updateProduct(@Param('id', ParseUUIDPipe) id: string, @Body() body: unknown) {
    return this.proxy.request(this.base, `/products/${id}`, { method: 'PATCH', body });
  }
}