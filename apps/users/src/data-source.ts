import 'dotenv/config';
import { DataSource } from 'typeorm';
import { buildTypeOrmOptions } from '../../../libs/common/src/database/typeorm.config.js';
import { Address } from './users/address.entity.js';
import { User } from './users/user.entity.js';

export default new DataSource(
  buildTypeOrmOptions(
    process.env.USERS_DB_URL!,
    [User, Address],
    [process.cwd() + '/apps/users/src/migrations/*{.ts,.js}'],
  ),
);