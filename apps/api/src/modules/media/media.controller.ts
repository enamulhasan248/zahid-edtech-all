import { Body, Controller, Delete, Get, HttpCode, Param, Post, Req, type RawBodyRequest } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import type { Request } from 'express';
import { CourseRole, Public } from '../../common/auth/decorators';
import { IdPipe } from '../../common/ids';
import { Ctx, type RequestCtx } from '../../common/request-context';
import { CreateUploadDto } from './media.dto';
import { MediaService } from './media.service';

/** T-04 uploads (api-contract.md Studio — media). */
@ApiTags('media')
@Controller()
export class MediaController {
  constructor(private readonly media: MediaService) {}

  @ApiBearerAuth() @CourseRole('TEACHER') @Post('media/uploads')
  createUpload(@Ctx() ctx: RequestCtx, @Body() dto: CreateUploadDto) {
    return this.media.createUpload(ctx, dto);
  }

  @ApiBearerAuth() @CourseRole('TEACHER', 'id', 'media') @HttpCode(200) @Post('media/uploads/:id/complete')
  complete(@Ctx() ctx: RequestCtx, @Param('id', IdPipe) id: string) {
    return this.media.complete(ctx, id);
  }

  @ApiBearerAuth() @CourseRole('TEACHER') @Get('courses/:courseId/media')
  list(@Param('courseId', IdPipe) courseId: string) {
    return this.media.list(courseId);
  }

  @ApiBearerAuth() @CourseRole('TEACHER', 'id', 'media') @HttpCode(204) @Delete('media/:id')
  async remove(@Ctx() ctx: RequestCtx, @Param('id', IdPipe) id: string) {
    await this.media.remove(ctx, id);
  }

  /** Video host → us; signature checked on the raw body. Unknown provider or bad signature = 404. */
  @Public() @SkipThrottle() @HttpCode(204) @Post('media/webhooks/:provider')
  async webhook(@Param('provider') provider: string, @Req() req: RawBodyRequest<Request>, @Body() body: unknown) {
    await this.media.webhook(provider, req.headers, req.rawBody, body);
  }
}
