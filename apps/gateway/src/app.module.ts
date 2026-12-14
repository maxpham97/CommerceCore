import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './auth/jwt.strategy.js';
import { CatalogController } from './catalog/catalog.controller.js';
import { MeController } from './me/me.controller.js';
import { ProxyService } from './proxy/proxy.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    PassportModule,
  ],
  controllers: [CatalogController, MeController],
  providers: [JwtStrategy, ProxyService],
})
export class AppModule {}
