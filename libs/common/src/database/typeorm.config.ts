import { DataSourceOptions } from 'typeorm';

export function buildTypeOrmOptions(
  url: string,
  entities: DataSourceOptions['entities'],
  migrations: DataSourceOptions['migrations'] = [],
): DataSourceOptions {
  return {
    type: 'postgres',
    url,
    entities,
    migrations,
    synchronize: false,
    logging: ['error', 'warn'],
  };
}
