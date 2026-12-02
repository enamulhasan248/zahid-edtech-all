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
exports.QuizzesService = void 0;
exports.quizProblems = quizProblems;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
/** Same rules as sp_check_node_publishable, so the builder can show which question is wrong (T-05). */
function quizProblems(questions) {
    if (!questions.length)
        return [{ questionId: null, problem: 'NO_QUESTIONS' }];
    const out = [];
    for (const q of questions) {
        const correct = q.options.filter((o) => o.isCorrect).length;
        if (q.options.length < 2)
            out.push({ questionId: q.id, problem: 'TOO_FEW_OPTIONS' });
        else if (q.questionType === 'TRUE_FALSE' && q.options.length !== 2)
            out.push({ questionId: q.id, problem: 'TRUE_FALSE_TWO_OPTIONS' });
        if (q.questionType === 'MULTIPLE_CHOICE' ? correct < 1 : correct !== 1)
            out.push({ questionId: q.id, problem: q.questionType === 'MULTIPLE_CHOICE' ? 'NEED_A_CORRECT' : 'NEED_ONE_CORRECT' });
    }
    return out;
}
const live = { deletedAt: null };
const fixed = (d) => (d == null ? null : d.toFixed(2));
/** Quiz builder (T-05). Attempts keep a frozen snapshot, so edits never change past results. */
let QuizzesService = class QuizzesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    createFor(tx, nodeId, courseId) {
        return tx.quiz.create({ data: { nodeId, courseId } });
    }
    async studio(id) {
        const quiz = await this.prisma.db.quiz.findUnique({
            where: { id },
            include: { node: { select: { title: true, status: true } }, questions: { where: live, include: { options: { where: live } } } },
        });
        if (!quiz)
            throw new errors_1.AppError('NOT_FOUND');
        const sort = (a) => [...a].sort((x, y) => (x.sortKey < y.sortKey ? -1 : 1));
        return {
            id: quiz.id, nodeId: quiz.nodeId, courseId: quiz.courseId, title: quiz.node.title, status: quiz.node.status,
            passPercent: fixed(quiz.passPercent), shuffleQuestions: quiz.shuffleQuestions, shuffleOptions: quiz.shuffleOptions,
            showCorrectAnswers: quiz.showCorrectAnswers, timeLimitSeconds: quiz.timeLimitSeconds, maxAttempts: quiz.maxAttempts,
            version: quiz.version, lockVersion: quiz.lockVersion,
            questions: sort(quiz.questions).map((q) => ({
                id: q.id, questionType: q.questionType, prompt: q.prompt, explanation: q.explanation, mediaAssetId: q.mediaAssetId, points: fixed(q.points), sortKey: q.sortKey,
                options: sort(q.options).map((o) => ({ id: o.id, label: o.label, isCorrect: o.isCorrect, sortKey: o.sortKey })),
            })),
            problems: quizProblems(quiz.questions),
        };
    }
    async updateSettings(ctx, id, d) {
        const { lockVersion, ...data } = d;
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const r = await tx.quiz.updateMany({ where: { id, lockVersion }, data: { ...data, version: { increment: 1 }, lockVersion: { increment: 1 } } });
            if (r.count === 0)
                throw new errors_1.AppError((await tx.quiz.count({ where: { id } })) ? 'STALE_WRITE' : 'NOT_FOUND');
        }, { action: 'QUIZ_UPDATED' });
        return this.studio(id);
    }
    async addQuestion(ctx, quizId, d) {
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const { options, ...q } = d;
            // DB: NODE_DELETED (quiz deleted), media must be an IMAGE of this course.
            const question = await tx.quizQuestion.create({ data: { ...this.questionData(q), quizId } });
            await tx.quizOption.createMany({ data: options.map((o) => ({ questionId: question.id, label: o.label, isCorrect: o.isCorrect, sortKey: o.sortKey })) });
            await this.bump(tx, quizId);
        }, { action: 'QUIZ_QUESTION_ADDED' });
        return this.studio(quizId);
    }
    async updateQuestion(ctx, questionId, d) {
        const existing = await this.prisma.db.quizQuestion.findFirst({ where: { id: questionId, ...live }, include: { options: { where: live } } });
        if (!existing)
            throw new errors_1.AppError('NOT_FOUND');
        const keep = new Set(d.options.filter((o) => o.id).map((o) => o.id));
        if ([...keep].some((oid) => !existing.options.some((o) => o.id === oid)))
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { options: 'INVALID' } });
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const { options, ...q } = d;
            await tx.quizQuestion.update({ where: { id: questionId }, data: this.questionData(q) });
            const now = new Date();
            const retire = existing.options.filter((o) => !keep.has(o.id)).map((o) => o.id);
            if (retire.length)
                await tx.quizOption.updateMany({ where: { id: { in: retire } }, data: { deletedAt: now } }); // past attempts reference them
            for (const o of options) {
                const data = { label: o.label, isCorrect: o.isCorrect, sortKey: o.sortKey };
                if (o.id)
                    await tx.quizOption.update({ where: { id: o.id }, data });
                else
                    await tx.quizOption.create({ data: { ...data, questionId } });
            }
            await this.bump(tx, existing.quizId);
        }, { action: 'QUIZ_QUESTION_UPDATED' });
        return this.studio(existing.quizId);
    }
    async removeQuestion(ctx, questionId) {
        const q = await this.prisma.db.quizQuestion.findFirst({ where: { id: questionId, ...live } });
        if (!q)
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.quizQuestion.update({ where: { id: questionId }, data: { deletedAt: new Date(), deletedById: ctx.userId } });
            await this.bump(tx, q.quizId);
        }, { action: 'QUIZ_QUESTION_REMOVED' });
        return this.studio(q.quizId);
    }
    /** Before a QUIZ node publishes: QUIZ_INVALID with the list of problems. */
    async assertPublishable(nodeId) {
        const quiz = await this.prisma.db.quiz.findUnique({ where: { nodeId }, include: { questions: { where: live, include: { options: { where: live } } } } });
        const problems = quizProblems(quiz?.questions ?? []);
        if (problems.length)
            throw new errors_1.AppError('QUIZ_INVALID', { problems });
    }
    questionData(q) {
        return {
            questionType: q.questionType,
            prompt: q.prompt,
            explanation: (q.explanation ?? undefined),
            mediaAssetId: q.mediaAssetId ?? null,
            points: q.points ?? 1,
            sortKey: q.sortKey,
        };
    }
    /** quiz.version tags attempts with the content they were taken on. */
    bump(tx, quizId) {
        return tx.quiz.update({ where: { id: quizId }, data: { version: { increment: 1 } } });
    }
};
exports.QuizzesService = QuizzesService;
exports.QuizzesService = QuizzesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], QuizzesService);
//# sourceMappingURL=quizzes.service.js.map