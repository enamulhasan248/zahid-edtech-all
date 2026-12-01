import { Inject, Injectable } from '@nestjs/common';
import { withAudit, type Prisma } from '@shikhi/db';
import { createHmac } from 'node:crypto';
import type { RequestCtx } from '../../common/request-context';
import { ENV, type Env } from '../../config/env';
import { PrismaService } from '../../infra/prisma.service';
import { TIME_ZONE } from '../../jobs/queues';
import { channelOf } from './channel';

export interface TouchInput {
  anonId: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  referrer?: string;
  landingPath: string;
}

const dhakaDay = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: TIME_ZONE });

/** X-06 / metric #1: attribution touches. Events, rollups and dashboards arrive in BE-5.4. */
@Injectable()
export class AnalyticsService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(ENV) private readonly env: Env,
  ) {}

  /** IPs are stored only as an HMAC with a daily salt (Arch §6 Personal data). */
  hashIp(ip: string | null | undefined, day = dhakaDay()) {
    return ip ? createHmac('sha256', this.env.IP_HASH_SECRET).update(`${day}|${ip}`).digest('hex') : null;
  }

  async recordTouch(ctx: RequestCtx, t: TouchInput) {
    const ownHost = new URL(this.env.WEB_ORIGIN).hostname;
    await withAudit(this.prisma.db, ctx, (tx) =>
      tx.attributionTouch.create({
        data: {
          anonymousId: t.anonId,
          userId: ctx.userId,
          channel: channelOf(t, ownHost),
          utmSource: t.utmSource, utmMedium: t.utmMedium, utmCampaign: t.utmCampaign, utmContent: t.utmContent, utmTerm: t.utmTerm,
          fbclid: t.fbclid, gclid: t.gclid, ttclid: t.ttclid,
          referrer: t.referrer,
          landingPath: t.landingPath,
          ipHash: this.hashIp(ctx.ip),
          userAgent: ctx.userAgent?.slice(0, 500),
        },
      }),
    );
  }

  /** At signup: claim the visitor's anonymous touches; first and last (signup) touch for users (X-06). */
  async linkTouches(tx: Prisma.TransactionClient, anonId: string, userId: string) {
    const touches = await tx.attributionTouch.findMany({ where: { anonymousId: anonId, userId: null }, orderBy: [{ occurredAt: 'asc' }, { id: 'asc' }], select: { id: true } });
    if (!touches.length) return { first: null, last: null };
    await tx.attributionTouch.updateMany({ where: { id: { in: touches.map((t) => t.id) } }, data: { userId } });
    return { first: touches[0].id, last: touches[touches.length - 1].id };
  }

  /** Latest touch of a user, for orders.attribution_touch_id (metric #4). */
  async lastTouchOf(userId: string) {
    return (await this.prisma.db.attributionTouch.findFirst({ where: { userId }, orderBy: { id: 'desc' }, select: { id: true } }))?.id ?? null;
  }
}
