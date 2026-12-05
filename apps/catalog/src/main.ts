import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { CatalogModule } from './catalog.module.js';

async function bootstrap() {
  const app = await NestFactory.create(CatalogModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableShutdownHooks();
  const port = Number(process.env.CATALOG_PORT ?? 3005);
  await app.listen(port);
  Logger.log(`catalog listening on http://localhost:${port}`, 'Bootstrap');
}
await bootstrap();
