import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  port: parseInt(process.env.APP_PORT, 10) || 3000,
  prefix: process.env.APP_PREFIX || 'api/v1',
  env: process.env.NODE_ENV || 'development',
}));
