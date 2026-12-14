import { BadGatewayException, HttpException, Injectable } from '@nestjs/common';

@Injectable()
export class ProxyService {
  async request<T = unknown>(
    baseUrl: string,
    path: string,
    init: { method?: string; body?: unknown } = {},
  ): Promise<T> {
    let res: Response;
    try {
      res = await fetch(baseUrl + path, {
        method: init.method ?? 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      });
    } catch {
      throw new BadGatewayException('Upstream service unavailable');
    }

    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { message: text };
    }

    if (!res.ok)
      throw new HttpException(data ?? { message: res.statusText }, res.status);
    return data as T;
  }
}
