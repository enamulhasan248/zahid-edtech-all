import { Global, Module, type DynamicModule } from '@nestjs/common';
import { ENV, type Env } from '../config/env';
import { PrismaService } from './prisma.service';
import { RedisService } from './redis';

/** Env, Prisma and Redis for both processes. Tests pass their own env. */
@Global()
@Module({})
export class InfraModule {
  static forRoot(env: Env): DynamicModule {
    return {
      module: InfraModule,
      providers: [{ provide: ENV, useValue: env }, PrismaService, RedisService],
      exports: [ENV, PrismaService, RedisService],
    };
  }
}

/** ioredis / BullMQ connection options from a redis:// URL. */
export function redisOptions(url: string) {
  const u = new URL(url);
  return {
    host: u.hostname,
    port: Number(u.port || 6379),
    password: u.password ? decodeURIComponent(u.password) : undefined,
    db: Number(u.pathname.replace('/', '') || 0),
    maxRetriesPerRequest: null, // BullMQ requirement
  };
}
