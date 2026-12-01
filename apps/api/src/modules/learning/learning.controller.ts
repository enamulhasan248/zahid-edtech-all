import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { IdPipe } from '../../common/ids';
import { Ctx, type RequestCtx } from '../../common/request-context';
import { ProgressDto } from './learning.dto';
import { LearningService } from './learning.service';

/** S-03, S-06 (api-contract.md Learning). Ownership: always the caller's own rows. */
@ApiTags('learning')
@ApiBearerAuth()
@Controller('me')
export class LearningController {
  constructor(private readonly learning: LearningService) {}

  @Get('courses')
  myCourses(@Ctx() ctx: RequestCtx) {
    return this.learning.myCourses(ctx);
  }

  @Get('courses/:courseId/progress')
  progress(@Ctx() ctx: RequestCtx, @Param('courseId', IdPipe) courseId: string) {
    return this.learning.courseProgress(ctx, courseId);
  }

  @Throttle({ default: { limit: 120, ttl: 60_000 } }) @Put('progress/:nodeId')
  save(@Ctx() ctx: RequestCtx, @Param('nodeId', IdPipe) nodeId: string, @Body() dto: ProgressDto) {
    return this.learning.saveProgress(ctx, nodeId, dto);
  }
}
