import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/auth/decorators';
import { Ctx, type RequestCtx } from '../../common/request-context';
import { TouchDto } from './analytics.dto';
import { AnalyticsService } from './analytics.service';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  /** X-06: first-visit UTM / click ids / referrer for the anon_id cookie. */
  @Public() @Throttle({ default: { limit: 30, ttl: 60_000 } }) @HttpCode(204) @Post('touch')
  async touch(@Ctx() ctx: RequestCtx, @Body() dto: TouchDto) {
    await this.analytics.recordTouch(ctx, dto);
  }
}
