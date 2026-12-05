import 'dotenv/config';
import { DataSource } from 'typeorm';
import { buildTypeOrmOptions } from '../../../libs/common/src/database/typeorm.config.js';
import { Category } from './categories/category.entity.js';
import { Product } from './products/product.entity.js';

export default new DataSource(
  buildTypeOrmOptions(
    process.env.CATALOG_DB_URL!,
    [Category, Product],
    [process.cwd() + '/apps/catalog/src/migrations/*{.ts,.js}'],
  ),
);