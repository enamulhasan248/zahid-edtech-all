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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditModule = exports.AuditController = exports.AuditService = exports.AuditQuery = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const pagination_1 = require("../../common/pagination");
const prisma_service_1 = require("../../infra/prisma.service");
class AuditQuery extends pagination_1.PageQuery {
}
exports.AuditQuery = AuditQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], AuditQuery.prototype, "table", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AuditQuery.prototype, "actor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['USER', 'SYSTEM', 'DB_DIRECT']),
    __metadata("design:type", String)
], AuditQuery.prototype, "actorType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], AuditQuery.prototype, "action", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], AuditQuery.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], AuditQuery.prototype, "to", void 0);
/** audit_logs is written only by DB triggers (X-08); this module only reads it. */
let AuditService = class AuditService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async page(scope, q) {
        const where = {
            ...scope,
            tableName: q.table,
            actorUserId: q.actor,
            actorType: q.actorType,
            appAction: q.action,
            ...((q.from || q.to) && { occurredAt: { gte: q.from, lte: q.to } }),
        };
        const [rows, total] = await Promise.all([
            this.prisma.db.auditLog.findMany({ where, orderBy: { id: 'desc' }, ...(0, pagination_1.skipTake)(q) }),
            this.prisma.db.auditLog.count({ where }),
        ]);
        const names = new Map((await this.prisma.db.user.findMany({ where: { id: { in: [...new Set(rows.map((r) => r.actorUserId).filter((x) => !!x))] } }, select: { id: true, fullName: true } })).map((u) => [u.id, u.fullName]));
        return (0, pagination_1.pageOf)(rows.map((r) => ({
            id: String(r.id), occurredAt: r.occurredAt, table: r.tableName, rowId: r.rowId, operation: r.operation, action: r.appAction, courseId: r.courseId, targetUserId: r.targetUserId,
            changedColumns: r.changedColumns, oldValues: r.oldValues, newValues: r.newValues, actorType: r.actorType, actorUserId: r.actorUserId, actorName: r.actorUserId ? (names.get(r.actorUserId) ?? null) : null,
            actorRole: r.actorRole, reason: r.reason, source: r.source, requestId: r.requestId, ip: r.ip, dbUser: r.actorType === 'DB_DIRECT' ? r.dbUser : undefined,
        })), total, q);
    }
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AuditService);
let AuditController = class AuditController {
    constructor(audit) {
        this.audit = audit;
    }
    /** CA-04 change history of a course (course admin). */
    course(courseId, q) {
        return this.audit.page({ courseId }, q);
    }
    /** A-02 per-user history. */
    user(id, q) {
        return this.audit.page({ targetUserId: id }, q);
    }
    /** W3-23 whole log; DB_DIRECT rows are console edits outside the app. */
    all(q) {
        return this.audit.page({}, q);
    }
};
exports.AuditController = AuditController;
__decorate([
    openapi.ApiOperation({ summary: "CA-04 change history of a course (course admin)." }),
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.Get)('courses/:courseId/history'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, AuditQuery]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "course", null);
__decorate([
    openapi.ApiOperation({ summary: "A-02 per-user history." }),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Get)('admin/users/:id/history'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, AuditQuery]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "user", null);
__decorate([
    openapi.ApiOperation({ summary: "W3-23 whole log; DB_DIRECT rows are console edits outside the app." }),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Get)('admin/audit'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AuditQuery]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "all", null);
exports.AuditController = AuditController = __decorate([
    (0, swagger_1.ApiTags)('audit'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [AuditService])
], AuditController);
let AuditModule = class AuditModule {
};
exports.AuditModule = AuditModule;
exports.AuditModule = AuditModule = __decorate([
    (0, common_1.Module)({ controllers: [AuditController], providers: [AuditService], exports: [AuditService] })
], AuditModule);
//# sourceMappingURL=audit.controller.js.map