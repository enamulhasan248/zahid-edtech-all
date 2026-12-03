"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AppModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = exports.DOMAIN_MODULES = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const throttler_1 = require("@nestjs/throttler");
const course_role_guard_1 = require("./common/auth/course-role.guard");
const jwt_auth_guard_1 = require("./common/auth/jwt-auth.guard");
const roles_guard_1 = require("./common/auth/roles.guard");
const exception_filter_1 = require("./common/exception.filter");
const request_context_middleware_1 = require("./common/request-context.middleware");
const throttler_2 = require("./common/throttler");
const health_controller_1 = require("./health/health.controller");
const infra_module_1 = require("./infra/infra.module");
const redis_1 = require("./infra/redis");
const queue_module_1 = require("./jobs/queue.module");
const community_module_1 = require("./modules/community/community.module");
const admin_module_1 = require("./modules/admin/admin.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
const audit_controller_1 = require("./modules/audit/audit.controller");
const auth_module_1 = require("./modules/auth/auth.module");
const commerce_module_1 = require("./modules/commerce/commerce.module");
const content_module_1 = require("./modules/content/content.module");
const courses_module_1 = require("./modules/courses/courses.module");
const learning_module_1 = require("./modules/learning/learning.module");
const media_module_1 = require("./modules/media/media.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const ops_controller_1 = require("./modules/ops/ops.controller");
const payments_module_1 = require("./modules/payments/payments.module");
const payouts_module_1 = require("./modules/payouts/payouts.module");
const quizzes_module_1 = require("./modules/quizzes/quizzes.module");
const settings_module_1 = require("./modules/settings/settings.module");
const users_module_1 = require("./modules/users/users.module");
const ports_module_1 = require("./ports/ports.module");
/** Domain modules shared by the API and the worker (added slice by slice). */
exports.DOMAIN_MODULES = [settings_module_1.SettingsModule, notifications_module_1.NotificationsModule, users_module_1.UsersModule, analytics_module_1.AnalyticsModule, auth_module_1.AuthModule, courses_module_1.CoursesModule, quizzes_module_1.QuizzesModule, content_module_1.ContentModule, media_module_1.MediaModule, learning_module_1.LearningModule, payments_module_1.PaymentsModule, commerce_module_1.CommerceModule, payouts_module_1.PayoutsModule, audit_controller_1.AuditModule, ops_controller_1.OpsModule, admin_module_1.AdminModule, community_module_1.CommunityModule];
/** HTTP process. Guards run in the pipeline order of Arch §4: throttle → JWT → roles → course role. */
let AppModule = AppModule_1 = class AppModule {
    static forRoot(env, extra = []) {
        return {
            module: AppModule_1,
            imports: [
                infra_module_1.InfraModule.forRoot(env),
                ports_module_1.PortsModule,
                queue_module_1.QueueModule,
                throttler_1.ThrottlerModule.forRootAsync({
                    inject: [redis_1.RedisService],
                    useFactory: (redis) => ({
                        throttlers: [{ name: 'default', ttl: 60_000, limit: 300 }], // tight per-route limits via @Throttle
                        storage: new throttler_2.RedisThrottlerStorage(redis),
                    }),
                }),
                ...exports.DOMAIN_MODULES,
                ...extra,
            ],
            controllers: [health_controller_1.HealthController],
            providers: [
                { provide: core_1.APP_GUARD, useClass: throttler_2.AppThrottlerGuard },
                { provide: core_1.APP_GUARD, useClass: jwt_auth_guard_1.JwtAuthGuard },
                { provide: core_1.APP_GUARD, useClass: roles_guard_1.RolesGuard },
                { provide: core_1.APP_GUARD, useClass: course_role_guard_1.CourseRoleGuard },
                { provide: core_1.APP_FILTER, useClass: exception_filter_1.AllExceptionsFilter },
            ],
        };
    }
    configure(consumer) {
        consumer.apply(request_context_middleware_1.RequestContextMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = AppModule_1 = __decorate([
    (0, common_1.Module)({})
], AppModule);
//# sourceMappingURL=app.module.js.map