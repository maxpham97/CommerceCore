import 'dotenv/config';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DataSource } from 'typeorm';

import { buildTypeOrmOptions } from '../../../libs/common/src/database/typeorm.config.js';
import { Order } from './orders/order.entity.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default new DataSource(
  buildTypeOrmOptions(
    process.env.ORDERS_DB_URL!,
    [Order],
    [join(__dirname, 'migrations', '*{.ts,.js}')],
  ),
);