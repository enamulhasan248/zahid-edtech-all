"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const rollup_service_1 = require("./rollup.service");
const n = (v) => Number(v ?? 0);
const money = (v) => n(v).toFixed(2);
const rate = (part, whole) => (whole ? Math.round((1000 * part) / whole) / 10 : 0);
const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** Admin dashboard (A-07, Spec §3.6 #1–#12): trends from the daily rollups, the rest live (Arch §8). */
let ReportsService = class ReportsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    period(from, to) {
        const t = to ?? (0, rollup_service_1.dhakaToday)();
        const f = from ?? (0, rollup_service_1.addDays)(t, -29);
        const real = (d) => DAY.test(d) && (0, rollup_service_1.addDays)(d, 0) === d; // rejects 2026-02-30
        if (!real(f) || !real(t) || f > t)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { from: 'INVALID' } });
        return { from: f, to: t, start: (0, rollup_service_1.dhakaDayRange)(f).start, end: (0, rollup_service_1.dhakaDayRange)(t).end };
    }
    sourceRows(p) {
        return this.prisma.db.analyticsDailySource.findMany({ where: { day: { gte: new Date(p.from), lte: new Date(p.to) } } });
    }
    courseRows(p, courseId) {
        return this.prisma.db.analyticsDailyCourse.findMany({ where: { day: { gte: new Date(p.from), lte: new Date(p.to) }, courseId } });
    }
    /** W3-01: KPI tiles vs the previous period, revenue by day, top courses and sources, needs-attention counts. */
    async overview(p) {
        const len = Math.round((p.end.getTime() - p.start.getTime()) / 86400_000);
        const prev = this.period((0, rollup_service_1.addDays)(p.from, -len), (0, rollup_service_1.addDays)(p.from, -1));
        const kpis = async (q) => {
            const [src, crs] = await Promise.all([this.sourceRows(q), this.courseRows(q)]);
            const paid = crs.reduce((s, r) => s + r.paidOrders, 0);
            const failed = crs.reduce((s, r) => s + r.failedPayments, 0);
            return {
                visits: src.reduce((s, r) => s + r.visits, 0),
                signups: src.reduce((s, r) => s + r.signups, 0),
                paidOrders: paid,
                revenue: money(crs.reduce((s, r) => s + n(r.revenue), 0)),
                refunds: money(crs.reduce((s, r) => s + n(r.refunds), 0)),
                netRevenue: money(crs.reduce((s, r) => s + n(r.revenue) - n(r.refunds), 0)),
                paymentFailureRate: rate(failed, failed + paid),
            };
        };
        const [current, previous, sales, acq, review, stuck, computed] = await Promise.all([
            kpis(p), kpis(prev), this.sales(p), this.acquisition(p),
            this.prisma.db.$queryRaw `SELECT COUNT(*) AS c FROM v_payments_needing_review`,
            this.prisma.db.$queryRaw `SELECT COUNT(*) AS c FROM v_stale_pending_payments`,
            this.prisma.db.analyticsDailyCourse.aggregate({ _max: { computedAt: true } }),
        ]);
        return {
            period: { from: p.from, to: p.to }, current, previous, revenueByDay: sales.byDay, topCourses: sales.byCourse.slice(0, 5), topSources: acq.bySource.slice(0, 5),
            needsAttention: { paymentsToReview: n(review[0]?.c), stuckPayments: n(stuck[0]?.c) }, computedAt: computed._max.computedAt,
        };
    }
    /** W3-18: #1 visits and signups by source, #5 cost per acquisition. */
    async acquisition(p) {
        const rows = await this.sourceRows(p);
        const by = new Map();
        for (const r of rows) {
            const k = `${r.channel}|${r.campaign}`;
            const x = by.get(k) ?? { channel: r.channel, campaign: r.campaign, visits: 0, uniqueVisitors: 0, signups: 0, checkouts: 0, paidOrders: 0, revenue: 0, adSpend: 0 };
            x.visits += r.visits;
            x.uniqueVisitors += r.uniqueVisitors;
            x.signups += r.signups;
            x.checkouts += r.checkouts;
            x.paidOrders += r.paidOrders;
            x.revenue += n(r.revenue);
            x.adSpend += n(r.adSpend);
            by.set(k, x);
        }
        const bySource = [...by.values()]
            .map((x) => ({ ...x, revenue: money(x.revenue), adSpend: money(x.adSpend), signupRate: rate(x.signups, x.uniqueVisitors), costPerAcquisition: x.paidOrders ? money(x.adSpend / x.paidOrders) : null }))
            .sort((a, b) => b.visits - a.visits || b.signups - a.signups);
        const byDay = new Map();
        for (const r of rows) {
            const d = r.day.toISOString().slice(0, 10);
            const x = byDay.get(d) ?? { day: d, visits: 0, signups: 0 };
            x.visits += r.visits;
            x.signups += r.signups;
            byDay.set(d, x);
        }
        return { period: { from: p.from, to: p.to }, bySource, byDay: [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day)) };
    }
    /** W3-19: #2 time on course page, #3 funnel, #7 completion / drop-off by chapter, #8 quiz pass rate + most failed questions. */
    async courses(p, courseId) {
        const rows = await this.courseRows(p, courseId);
        const titles = new Map((await this.prisma.db.course.findMany({ where: { id: { in: [...new Set(rows.map((r) => r.courseId).concat(courseId ? [courseId] : []))] } }, select: { id: true, title: true } })).map((c) => [c.id, c.title]));
        const agg = new Map();
        for (const r of rows) {
            const x = agg.get(r.courseId) ?? { pageViews: 0, uniqueVisitors: 0, engagedSeconds: 0, signups: 0, checkouts: 0, paidOrders: 0 };
            x.pageViews += r.pageViews;
            x.uniqueVisitors += r.uniqueVisitors;
            x.engagedSeconds += Number(r.engagedSeconds);
            x.signups += r.signups;
            x.checkouts += r.checkouts;
            x.paidOrders += r.paidOrders;
            agg.set(r.courseId, x);
        }
        const perCourse = [...agg.entries()].map(([id, x]) => ({
            courseId: id, title: titles.get(id) ?? null,
            timeOnPage: { pageViews: x.pageViews, avgEngagedSeconds: x.pageViews ? Math.round(x.engagedSeconds / x.pageViews) : 0 }, // #2
            funnel: { views: x.uniqueVisitors, signups: x.signups, checkouts: x.checkouts, paid: x.paidOrders, viewToPaidRate: rate(x.paidOrders, x.uniqueVisitors) }, // #3
        }));
        return { period: { from: p.from, to: p.to }, courses: perCourse, ...(courseId && { chapters: await this.chapterCompletion(courseId), quiz: await this.quizStats(courseId, p) }) };
    }
    /** #7: per chapter, enrolled students who started it and who finished every visible lesson in it. */
    async chapterCompletion(courseId) {
        const rows = await this.prisma.db.$queryRaw `
      SELECT ch.id, ch.title, ch.sort_key AS sortKey,
             (SELECT COUNT(*) FROM v_node_visibility v JOIN content_nodes n ON n.id = v.id
               WHERE v.is_visible = 1 AND n.node_type = 'LESSON' AND (n.parent_id = ch.id OR n.parent_id IN (SELECT id FROM content_nodes s WHERE s.parent_id = ch.id)
                 OR n.parent_id IN (SELECT ss.id FROM content_nodes ss JOIN content_nodes s ON s.id = ss.parent_id WHERE s.parent_id = ch.id))) AS lessons,
             (SELECT COUNT(DISTINCT lp.user_id) FROM lesson_progress lp JOIN content_nodes n ON n.id = lp.node_id
               WHERE n.parent_id = ch.id OR n.parent_id IN (SELECT id FROM content_nodes s WHERE s.parent_id = ch.id)
                 OR n.parent_id IN (SELECT ss.id FROM content_nodes ss JOIN content_nodes s ON s.id = ss.parent_id WHERE s.parent_id = ch.id)) AS started,
             0 AS completed
        FROM content_nodes ch JOIN v_node_visibility v ON v.id = ch.id AND v.is_visible = 1
       WHERE ch.course_id = ${courseId} AND ch.node_type = 'CHAPTER'`;
        const enrolled = await this.prisma.db.enrollment.count({ where: { courseId, status: 'ACTIVE' } });
        const out = [];
        for (const r of rows.sort((a, b) => (a.sortKey < b.sortKey ? -1 : 1))) {
            const [c] = await this.prisma.db.$queryRaw `
        SELECT COUNT(*) AS completed FROM (
          SELECT lp.user_id FROM lesson_progress lp JOIN content_nodes n ON n.id = lp.node_id JOIN v_node_visibility v ON v.id = n.id AND v.is_visible = 1
           WHERE lp.status = 'COMPLETED' AND (n.parent_id = ${r.id} OR n.parent_id IN (SELECT id FROM content_nodes s WHERE s.parent_id = ${r.id})
             OR n.parent_id IN (SELECT ss.id FROM content_nodes ss JOIN content_nodes s ON s.id = ss.parent_id WHERE s.parent_id = ${r.id}))
           GROUP BY lp.user_id HAVING COUNT(*) >= ${n(r.lessons)}) x`;
            const started = n(r.started);
            const completed = n(r.lessons) ? n(c?.completed) : 0;
            out.push({ chapterId: r.id, title: r.title, lessons: n(r.lessons), enrolled, started, completed, completionRate: rate(completed, enrolled), dropOffRate: rate(started - completed, started) });
        }
        return out;
    }
    /** #8: pass rate and the questions most often answered wrong; teacher previews excluded. */
    async quizStats(courseId, p) {
        const quizzes = await this.prisma.db.$queryRaw `
      SELECT q.id AS quizId, n.title, COUNT(a.id) AS attempts, COALESCE(SUM(a.passed = 1), 0) AS passed
        FROM quizzes q JOIN content_nodes n ON n.id = q.node_id
        LEFT JOIN quiz_attempts a ON a.quiz_id = q.id AND a.status = 'SUBMITTED' AND a.is_teacher_preview = 0 AND a.submitted_at >= ${p.start} AND a.submitted_at < ${p.end}
       WHERE q.course_id = ${courseId} GROUP BY q.id, n.title`;
        const failed = await this.prisma.db.$queryRaw `
      SELECT qq.id AS questionId, qq.quiz_id AS quizId, qq.prompt, SUM(ans.is_correct = 0) AS wrong, COUNT(*) AS answered
        FROM quiz_attempt_answers ans JOIN quiz_attempts a ON a.id = ans.attempt_id JOIN quiz_questions qq ON qq.id = ans.question_id
       WHERE a.course_id = ${courseId} AND a.status = 'SUBMITTED' AND a.is_teacher_preview = 0 AND a.submitted_at >= ${p.start} AND a.submitted_at < ${p.end}
       GROUP BY qq.id, qq.quiz_id, qq.prompt ORDER BY wrong DESC, answered DESC LIMIT 10`;
        return {
            quizzes: quizzes.map((q) => ({ quizId: q.quizId, title: q.title, attempts: n(q.attempts), passed: n(q.passed), passRate: rate(n(q.passed), n(q.attempts)) })),
            mostFailedQuestions: failed.map((f) => ({ questionId: f.questionId, quizId: f.quizId, prompt: typeof f.prompt === 'string' ? JSON.parse(f.prompt) : f.prompt, wrong: n(f.wrong), answered: n(f.answered), wrongRate: rate(n(f.wrong), n(f.answered)) })),
        };
    }
    /** W3-20: #4 revenue by course / day / source (net of refunds), #6 failure + abandoned checkout, #10 repeat purchase. */
    async sales(p) {
        const [crs, src] = await Promise.all([this.courseRows(p), this.sourceRows(p)]);
        const titles = new Map((await this.prisma.db.course.findMany({ where: { id: { in: [...new Set(crs.map((r) => r.courseId))] } }, select: { id: true, title: true } })).map((c) => [c.id, c.title]));
        const sum = (rows, key, pick) => {
            const m = new Map();
            for (const r of rows) {
                const x = m.get(key(r)) ?? { revenue: 0, refunds: 0, orders: 0 };
                const v = pick(r);
                x.revenue += v.revenue;
                x.refunds += v.refunds;
                x.orders += v.orders;
                m.set(key(r), x);
            }
            return [...m.entries()].map(([k, x]) => ({ key: k, paidOrders: x.orders, revenue: money(x.revenue), refunds: money(x.refunds), net: money(x.revenue - x.refunds) }));
        };
        const course = (r) => ({ revenue: n(r.revenue), refunds: n(r.refunds), orders: r.paidOrders });
        const byCourse = sum(crs, (r) => r.courseId, course).map(({ key, ...x }) => ({ courseId: key, title: titles.get(key) ?? null, ...x })).sort((a, b) => Number(b.net) - Number(a.net));
        const byDay = sum(crs, (r) => r.day.toISOString().slice(0, 10), course).map(({ key, ...x }) => ({ day: key, ...x })).sort((a, b) => a.day.localeCompare(b.day));
        const bySource = sum(src, (r) => r.channel, (r) => ({ revenue: n(r.revenue), refunds: n(r.refunds), orders: r.paidOrders })).map(({ key, ...x }) => ({ channel: key, ...x })).sort((a, b) => Number(b.net) - Number(a.net));
        const t = crs.reduce((a, r) => ({ paid: a.paid + r.paidOrders, failed: a.failed + r.failedPayments, checkouts: a.checkouts + r.checkouts, abandoned: a.abandoned + r.abandonedCheckouts }), { paid: 0, failed: 0, checkouts: 0, abandoned: 0 });
        const [repeat] = await this.prisma.db.$queryRaw `
      SELECT COUNT(*) AS buyers, COALESCE(SUM(c >= 2), 0) AS repeaters FROM (SELECT user_id, COUNT(*) AS c FROM orders WHERE paid_at IS NOT NULL AND total_amount > 0 GROUP BY user_id) x`;
        return {
            period: { from: p.from, to: p.to }, byCourse, byDay, bySource,
            payments: { paymentFailureRate: rate(t.failed, t.failed + t.paid), abandonedCheckoutRate: rate(t.abandoned, t.checkouts), failed: t.failed, paid: t.paid, checkouts: t.checkouts, abandoned: t.abandoned }, // #6
            repeatPurchase: { buyers: n(repeat?.buyers), repeatBuyers: n(repeat?.repeaters), rate: rate(n(repeat?.repeaters), n(repeat?.buyers)) }, // #10
        };
    }
    /** W3-21: #9 weekly active students, #11 teacher activity, #12 search terms (zero-result first). */
    async engagement(p) {
        const weekly = await this.prisma.db.$queryRaw `
      SELECT DATE_FORMAT(DATE_SUB(DATE(CONVERT_TZ(last_viewed_at, '+00:00', '+06:00')), INTERVAL WEEKDAY(CONVERT_TZ(last_viewed_at, '+00:00', '+06:00')) DAY), '%Y-%m-%d') AS week,
             COUNT(DISTINCT user_id) AS students
        FROM lesson_progress WHERE last_viewed_at >= ${p.start} AND last_viewed_at < ${p.end} GROUP BY week ORDER BY week`;
        const activity = await this.prisma.db.$queryRaw `
      SELECT actor_user_id AS actorUserId, app_action AS action, COUNT(*) AS c FROM audit_logs
       WHERE occurred_at >= ${p.start} AND occurred_at < ${p.end} AND actor_type = 'USER'
         AND app_action IN ('COURSE_CREATED', 'COURSE_PUBLISHED', 'NODE_CREATED', 'LESSON_PUBLISHED', 'NODE_PUBLISHED', 'QUIZ_QUESTION_ADDED')
         AND table_name IN ('courses', 'content_nodes', 'content_revisions', 'quiz_questions')
       GROUP BY actor_user_id, app_action`;
        const names = new Map((await this.prisma.db.user.findMany({ where: { id: { in: [...new Set(activity.map((a) => a.actorUserId))] } }, select: { id: true, fullName: true, role: true } })).map((u) => [u.id, u]));
        const teachers = new Map();
        for (const a of activity) {
            const u = names.get(a.actorUserId);
            if (u && u.role === 'STUDENT')
                continue;
            const x = teachers.get(a.actorUserId) ?? { teacherId: a.actorUserId, fullName: u?.fullName ?? null, actions: {} };
            x.actions[a.action] = (x.actions[a.action] ?? 0) + n(a.c);
            teachers.set(a.actorUserId, x);
        }
        const terms = await this.prisma.db.$queryRaw `
      SELECT normalized_query AS term, COUNT(*) AS searches, SUM(result_count = 0) AS zero, AVG(result_count) AS avgResults
        FROM search_logs WHERE created_at >= ${p.start} AND created_at < ${p.end} GROUP BY normalized_query
       ORDER BY (SUM(result_count = 0) > 0) DESC, COUNT(*) DESC LIMIT 50`;
        return {
            period: { from: p.from, to: p.to },
            weeklyActiveStudents: weekly.map((w) => ({ weekStarting: w.week, students: n(w.students) })),
            teacherActivity: [...teachers.values()].sort((a, b) => Object.values(b.actions).reduce((s, v) => s + v, 0) - Object.values(a.actions).reduce((s, v) => s + v, 0)),
            searchTerms: terms.map((t) => ({ term: t.term, searches: n(t.searches), zeroResultSearches: n(t.zero), avgResults: Math.round(n(t.avgResults) * 10) / 10 })),
        };
    }
    // ---- ad spend (#5) ----
    async adSpend(p) {
        const rows = await this.prisma.db.adSpend.findMany({ where: { spendDate: { gte: new Date(p.from), lte: new Date(p.to) } }, orderBy: [{ spendDate: 'desc' }, { channel: 'asc' }] });
        return rows.map((r) => this.spendView(r));
    }
    async addSpend(ctx, d) {
        if (!DAY.test(d.spendDate))
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { spendDate: 'INVALID' } });
        const r = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.adSpend.create({ data: { spendDate: new Date(d.spendDate), channel: d.channel, campaign: d.campaign ?? '', amount: d.amount, note: d.note, enteredById: ctx.userId } }), { action: 'AD_SPEND_ADDED' }).catch((e) => {
            throw e.code === 'P2002' ? new errors_1.AppError('DUPLICATE') : e;
        });
        return this.spendView(r);
    }
    async updateSpend(ctx, id, d) {
        if (!(await this.prisma.db.adSpend.count({ where: { id } })))
            throw new errors_1.AppError('NOT_FOUND');
        return this.spendView(await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.adSpend.update({ where: { id }, data: d }), { action: 'AD_SPEND_UPDATED' }));
    }
    async deleteSpend(ctx, id) {
        if (!(await this.prisma.db.adSpend.count({ where: { id } })))
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.adSpend.delete({ where: { id } }), { action: 'AD_SPEND_DELETED' });
    }
    spendView(r) {
        return { id: r.id, spendDate: r.spendDate.toISOString().slice(0, 10), channel: r.channel, campaign: r.campaign, amount: money(r.amount), note: r.note };
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map