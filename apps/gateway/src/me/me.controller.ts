import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AuthUser } from '../auth/jwt.strategy.js';
import { CurrentUser } from '../auth/roles.js';
import { ProxyService } from '../proxy/proxy.service.js';

@Controller('/api/me')
export class MeController {
  private readonly base: string;

  constructor(
    private readonly proxy: ProxyService,
    config: ConfigService,
  ) {
    this.base = config.getOrThrow<string>('USERS_URL');
  }

  private ensure(user: AuthUser) {
    return this.proxy.request(this.base, '/users/ensure', {
      method: 'POST',
      body: { id: user.id, email: user.email, fullName: user.fullName },
    });
  }

  @Get()
  me(@CurrentUser() user: AuthUser) {
    return this.ensure(user);
  }
  @Patch()
  async update(@CurrentUser() user: AuthUser, @Body() body: unknown) {
    await this.ensure(user);
    return this.proxy.request(this.base, `/users/${user.id}`, {
      method: 'PATCH',
      body,
    });
  }

  @Get('addresses')
  async addresses(@CurrentUser() user: AuthUser) {
    await this.ensure(user);
    return this.proxy.request(this.base, `/users/${user.id}/addresses`);
  }

  @Post('addresses')
  async addAddress(@CurrentUser() user: AuthUser, @Body() body: unknown) {
    await this.ensure(user);
    return this.proxy.request(this.base, `/users/${user.id}/addresses`, {
      method: 'POST',
      body,
    });
  }
}
