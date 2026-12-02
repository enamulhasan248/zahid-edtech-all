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
exports.AttemptsService = void 0;
exports.grade = grade;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const node_crypto_1 = require("node:crypto");
const course_access_service_1 = require("../../common/auth/course-access.service");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const shuffle = (a) => {
    const x = [...a];
    for (let i = x.length - 1; i > 0; i--) {
        const j = (0, node_crypto_1.randomInt)(i + 1);
        [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
};
const sameSet = (a, b) => a.length === b.length && a.every((v) => b.includes(v));
const round2 = (n) => Math.round(n * 100) / 100;
/** Grades one snapshot question: all-or-nothing (exact set of correct options). */
function grade(q, selected) {
    const correct = q.options.filter((o) => o.isCorrect).map((o) => o.id);
    const isCorrect = sameSet([...new Set(selected)], correct);
    return { isCorrect, pointsAwarded: isCorrect ? q.points : 0 };
}
/** Quiz taking (S-05). Quizzes never block progress: nothing here gates lessons. */
let AttemptsService = class AttemptsService {
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async quizFor(ctx, quizId) {
        const quiz = await this.prisma.db.quiz.findUnique({ where: { id: quizId }, include: { node: { select: { title: true } } } });
        if (!quiz)
            throw new errors_1.AppError('NOT_FOUND');
        const reason = await this.access.canAccessNode(ctx.userId, quiz.nodeId);
        if (reason !== 'OK')
            throw course_access_service_1.CourseAccessService.denyError(reason);
        return quiz;
    }
    async overview(ctx, quizId) {
        const quiz = await this.quizFor(ctx, quizId);
        const [questionCount, attempts] = await Promise.all([
            this.prisma.db.quizQuestion.count({ where: { quizId, deletedAt: null } }),
            this.prisma.db.quizAttempt.findMany({ where: { quizId, userId: ctx.userId }, orderBy: { attemptNo: 'asc' } }),
        ]);
        const used = attempts.filter((a) => a.status !== 'ABANDONED').length;
        const submitted = attempts.filter((a) => a.status === 'SUBMITTED');
        const best = submitted.reduce((m, a) => Math.max(m ?? 0, Number(a.scorePercent ?? 0)), null);
        return {
            id: quiz.id, nodeId: quiz.nodeId, title: quiz.node.title, passPercent: quiz.passPercent.toFixed(2), maxAttempts: quiz.maxAttempts,
            timeLimitSeconds: quiz.timeLimitSeconds, questionCount, attemptsUsed: used, attemptsLeft: quiz.maxAttempts == null ? null : Math.max(quiz.maxAttempts - used, 0),
            bestScorePercent: best, passed: submitted.some((a) => a.passed), inProgressAttemptId: attempts.find((a) => a.status === 'IN_PROGRESS')?.id ?? null,
        };
    }
    /** Start, or resume the open attempt (double-click "Start" yields the same attempt; DB guard). */
    async start(ctx, quizId) {
        const quiz = await this.quizFor(ctx, quizId);
        const open = await this.prisma.db.quizAttempt.findFirst({ where: { quizId, userId: ctx.userId, status: 'IN_PROGRESS' } });
        if (open)
            return this.view(open.id, ctx);
        const questions = await this.prisma.db.quizQuestion.findMany({ where: { quizId, deletedAt: null }, include: { options: { where: { deletedAt: null } } } });
        if (!questions.length)
            throw new errors_1.AppError('QUIZ_INVALID', { problems: [{ questionId: null, problem: 'NO_QUESTIONS' }] });
        const byKey = (a) => [...a].sort((x, y) => (x.sortKey < y.sortKey ? -1 : 1));
        const snapshot = {
            questions: (quiz.shuffleQuestions ? shuffle(questions) : byKey(questions)).map((q) => ({
                id: q.id, questionType: q.questionType, prompt: q.prompt, explanation: q.explanation, mediaAssetId: q.mediaAssetId, points: Number(q.points),
                options: (quiz.shuffleOptions ? shuffle(q.options) : byKey(q.options)).map((o) => ({ id: o.id, label: o.label, isCorrect: o.isCorrect })),
            })),
        };
        const isTeacherPreview = !!(await this.access.roleOf(ctx.userId, quiz.courseId));
        try {
            const a = await (0, db_1.withAudit)(this.prisma.db, ctx, 
            // DB: QUIZ_ACCESS_DENIED, QUIZ_ATTEMPTS_EXHAUSTED; attempt_no and quiz_version set by trigger.
            (tx) => tx.quizAttempt.create({ data: { quizId, courseId: quiz.courseId, userId: ctx.userId, questionsSnapshot: snapshot, maxPoints: snapshot.questions.reduce((s, q) => s + q.points, 0), isTeacherPreview } }), { action: 'QUIZ_ATTEMPT_STARTED' });
            return this.view(a.id, ctx);
        }
        catch (e) {
            if (e.code !== 'P2002')
                throw e;
            const raced = await this.prisma.db.quizAttempt.findFirstOrThrow({ where: { quizId, userId: ctx.userId, status: 'IN_PROGRESS' } });
            return this.view(raced.id, ctx);
        }
    }
    async saveAnswers(ctx, attemptId, answers) {
        const a = await this.own(ctx, attemptId);
        if (a.status !== 'IN_PROGRESS')
            throw new errors_1.AppError('ATTEMPT_FINAL');
        const snap = a.questionsSnapshot;
        for (const ans of answers) {
            const q = snap.questions.find((x) => x.id === ans.questionId);
            if (!q)
                throw new errors_1.AppError('QUESTION_NOT_IN_QUIZ');
            const ids = [...new Set(ans.selectedOptionIds)];
            if (ids.some((id) => !q.options.some((o) => o.id === id)) || (q.questionType !== 'MULTIPLE_CHOICE' && ids.length > 1))
                throw new errors_1.AppError('INVALID_ANSWER');
        }
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            for (const ans of answers) {
                const selectedOptionIds = [...new Set(ans.selectedOptionIds)];
                await tx.quizAttemptAnswer.upsert({
                    where: { attemptId_questionId: { attemptId, questionId: ans.questionId } },
                    create: { attemptId, questionId: ans.questionId, selectedOptionIds },
                    update: { selectedOptionIds, answeredAt: new Date() },
                });
            }
        });
    }
    /** Write every answer with its score, then submit (submitted attempts are final: DB ATTEMPT_FINAL). */
    async submit(ctx, attemptId) {
        const a = await this.own(ctx, attemptId);
        if (a.status !== 'IN_PROGRESS')
            throw new errors_1.AppError('ATTEMPT_FINAL');
        const snap = a.questionsSnapshot;
        const saved = new Map(a.answers.map((x) => [x.questionId, x.selectedOptionIds ?? []]));
        let score = 0;
        const max = snap.questions.reduce((s, q) => s + q.points, 0);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            for (const q of snap.questions) {
                const selectedOptionIds = saved.get(q.id) ?? []; // unanswered counts as wrong (analytics #8)
                const g = grade(q, selectedOptionIds);
                score += g.pointsAwarded;
                await tx.quizAttemptAnswer.upsert({
                    where: { attemptId_questionId: { attemptId, questionId: q.id } },
                    create: { attemptId, questionId: q.id, selectedOptionIds, ...g },
                    update: g,
                });
            }
            const scorePercent = max ? round2((100 * score) / max) : 0;
            await tx.quizAttempt.update({ where: { id: attemptId }, data: { status: 'SUBMITTED', scorePoints: score, maxPoints: max, scorePercent, passed: scorePercent >= Number(a.quiz.passPercent) } });
        }, { action: 'QUIZ_ATTEMPT_SUBMITTED' });
        return this.view(attemptId, ctx);
    }
    async mine(ctx, quizId) {
        const rows = await this.prisma.db.quizAttempt.findMany({ where: { userId: ctx.userId, quizId }, orderBy: [{ startedAt: 'desc' }], take: 100 });
        return rows.map((a) => ({ id: a.id, quizId: a.quizId, courseId: a.courseId, attemptNo: a.attemptNo, status: a.status, scorePercent: a.scorePercent?.toFixed(2) ?? null, passed: a.passed, startedAt: a.startedAt, submittedAt: a.submittedAt, isTeacherPreview: a.isTeacherPreview }));
    }
    /** Student view of an attempt: answers hidden until submitted; review only if the quiz shows correct answers. */
    async view(attemptId, ctx) {
        const a = await this.own(ctx, attemptId);
        const snap = a.questionsSnapshot;
        const answers = new Map(a.answers.map((x) => [x.questionId, x]));
        const done = a.status === 'SUBMITTED';
        const review = done && a.quiz.showCorrectAnswers;
        return {
            id: a.id, quizId: a.quizId, nodeId: a.quiz.nodeId, attemptNo: a.attemptNo, status: a.status, startedAt: a.startedAt, submittedAt: a.submittedAt,
            deadline: a.quiz.timeLimitSeconds ? new Date(a.startedAt.getTime() + a.quiz.timeLimitSeconds * 1000) : null,
            result: done ? { scorePoints: a.scorePoints?.toFixed(2), maxPoints: a.maxPoints?.toFixed(2), scorePercent: a.scorePercent?.toFixed(2), passed: a.passed } : null,
            questions: snap.questions.map((q) => {
                const ans = answers.get(q.id);
                return {
                    id: q.id, questionType: q.questionType, prompt: q.prompt, mediaAssetId: q.mediaAssetId, points: q.points,
                    options: q.options.map((o) => ({ id: o.id, label: o.label, ...(review && { isCorrect: o.isCorrect }) })),
                    selectedOptionIds: ans?.selectedOptionIds ?? [],
                    ...(done && { isCorrect: ans?.isCorrect ?? false }),
                    ...(review && { explanation: q.explanation }),
                };
            }),
        };
    }
    async own(ctx, attemptId) {
        const a = await this.prisma.db.quizAttempt.findUnique({ where: { id: attemptId }, include: { answers: true, quiz: { select: { showCorrectAnswers: true, passPercent: true, timeLimitSeconds: true, nodeId: true } } } });
        if (!a || a.userId !== ctx.userId)
            throw new errors_1.AppError('NOT_FOUND'); // ownership: a student sees only their own attempts
        return a;
    }
};
exports.AttemptsService = AttemptsService;
exports.AttemptsService = AttemptsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        course_access_service_1.CourseAccessService])
], AttemptsService);
//# sourceMappingURL=attempts.service.js.map