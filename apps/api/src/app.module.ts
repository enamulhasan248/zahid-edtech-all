import { Module, type DynamicModule, type MiddlewareConsumer, type NestModule } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { CourseAccessService } from './common/auth/course-access.service';
import { CourseRoleGuard } from './common/auth/course-role.guard';
import { JwtAuthGuard } from './common/auth/jwt-auth.guard';
import { RolesGuard } from './common/auth/roles.guard';
import { AllExceptionsFilter } from './common/exception.filter';
import { RequestContextMiddleware } from './common/request-context.middleware';
import { AppThrottlerGuard, RedisThrottlerStorage } from './common/throttler';
import type { Env } from './config/env';
import { HealthController } from './health/health.controller';
import { InfraModule } from './infra/infra.module';
import { RedisService } from './infra/redis';
import { QueueModule } from './jobs/queue.module';
import { PortsModule } from './ports/ports.module';

type Imports = NonNullable<DynamicModule['imports']>;

/** Domain modules shared by the API and the worker (added slice by slice). */
export const DOMAIN_MODULES: Imports = [];

/** HTTP process. Guards run in the pipeline order of Arch §4: throttle → JWT → roles → course role. */
@Module({})
export class AppModule implements NestModule {
  static forRoot(env: Env, extra: Imports = []): DynamicModule {
    return {
      module: AppModule,
      imports: [
        InfraModule.forRoot(env),
        PortsModule,
        QueueModule,
        JwtModule.register({ global: true, secret: env.JWT_ACCESS_SECRET, signOptions: { expiresIn: env.JWT_ACCESS_TTL_SECONDS } }),
        ThrottlerModule.forRootAsync({
          inject: [RedisService],
          useFactory: (redis: RedisService) => ({
            throttlers: [{ name: 'default', ttl: 60_000, limit: 300 }], // tight per-route limits via @Throttle
            storage: new RedisThrottlerStorage(redis),
          }),
        }),
        ...DOMAIN_MODULES,
        ...extra,
      ],
      controllers: [HealthController],
      providers: [
        CourseAccessService,
        { provide: APP_GUARD, useClass: AppThrottlerGuard },
        { provide: APP_GUARD, useClass: JwtAuthGuard },
        { provide: APP_GUARD, useClass: RolesGuard },
        { provide: APP_GUARD, useClass: CourseRoleGuard },
        { provide: APP_FILTER, useClass: AllExceptionsFilter },
      ],
      exports: [CourseAccessService],
    };
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes('*');
  }
}
