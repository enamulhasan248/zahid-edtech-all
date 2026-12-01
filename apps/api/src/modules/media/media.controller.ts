import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query, Req, Res, type RawBodyRequest } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { CourseRole, Public } from '../../common/auth/decorators';
import { IdPipe } from '../../common/ids';
import { Ctx, type RequestCtx } from '../../common/request-context';
import { CreateUploadDto, MediaUrlQuery } from './media.dto';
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

  /** X-03: per-view signed URL (5 min file / 2 h video token). Never cached. */
  @Public() @Throttle({ default: { limit: 120, ttl: 60_000 } }) @Get('media/:id/url')
  async url(@Ctx() ctx: RequestCtx, @Param('id', IdPipe) id: string, @Query() q: MediaUrlQuery, @Res({ passthrough: true }) res: Response) {
    res.setHeader('cache-control', 'no-store');
    return this.media.signedUrl(ctx, id, q.nodeId);
  }

  /** Stable URL for course thumbnails / teacher avatars on cached public pages. */
  @Public() @SkipThrottle() @Get('media/:id/public')
  async publicImage(@Param('id', IdPipe) id: string, @Res() res: Response) {
    res.setHeader('cache-control', 'public, max-age=240');
    res.redirect(302, await this.media.publicImage(id));
  }

  /** Video host → us; signature checked on the raw body. Unknown provider or bad signature = 404. */
  @Public() @SkipThrottle() @HttpCode(204) @Post('media/webhooks/:provider')
  async webhook(@Param('provider') provider: string, @Req() req: RawBodyRequest<Request>, @Body() body: unknown) {
    await this.media.webhook(provider, req.headers, req.rawBody, body);
  }
}
