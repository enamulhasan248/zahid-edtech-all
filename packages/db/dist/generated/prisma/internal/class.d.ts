import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.ts";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
    /**
   * ## Prisma Client
   *
   * Type-safe database client for TypeScript
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.user`: Exposes CRUD operations for the **User** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more Users
  * const users = await prisma.user.findMany()
  * ```
  */
    get user(): Prisma.UserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.authSession`: Exposes CRUD operations for the **AuthSession** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AuthSessions
      * const authSessions = await prisma.authSession.findMany()
      * ```
      */
    get authSession(): Prisma.AuthSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.verificationToken`: Exposes CRUD operations for the **VerificationToken** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more VerificationTokens
      * const verificationTokens = await prisma.verificationToken.findMany()
      * ```
      */
    get verificationToken(): Prisma.VerificationTokenDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.attributionTouch`: Exposes CRUD operations for the **AttributionTouch** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AttributionTouches
      * const attributionTouches = await prisma.attributionTouch.findMany()
      * ```
      */
    get attributionTouch(): Prisma.AttributionTouchDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.platformSetting`: Exposes CRUD operations for the **PlatformSetting** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PlatformSettings
      * const platformSettings = await prisma.platformSetting.findMany()
      * ```
      */
    get platformSetting(): Prisma.PlatformSettingDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.course`: Exposes CRUD operations for the **Course** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Courses
      * const courses = await prisma.course.findMany()
      * ```
      */
    get course(): Prisma.CourseDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.courseSlugRedirect`: Exposes CRUD operations for the **CourseSlugRedirect** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CourseSlugRedirects
      * const courseSlugRedirects = await prisma.courseSlugRedirect.findMany()
      * ```
      */
    get courseSlugRedirect(): Prisma.CourseSlugRedirectDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.courseTeacher`: Exposes CRUD operations for the **CourseTeacher** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CourseTeachers
      * const courseTeachers = await prisma.courseTeacher.findMany()
      * ```
      */
    get courseTeacher(): Prisma.CourseTeacherDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.contentNode`: Exposes CRUD operations for the **ContentNode** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ContentNodes
      * const contentNodes = await prisma.contentNode.findMany()
      * ```
      */
    get contentNode(): Prisma.ContentNodeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.contentRevision`: Exposes CRUD operations for the **ContentRevision** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ContentRevisions
      * const contentRevisions = await prisma.contentRevision.findMany()
      * ```
      */
    get contentRevision(): Prisma.ContentRevisionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.contentRevisionAttachment`: Exposes CRUD operations for the **ContentRevisionAttachment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ContentRevisionAttachments
      * const contentRevisionAttachments = await prisma.contentRevisionAttachment.findMany()
      * ```
      */
    get contentRevisionAttachment(): Prisma.ContentRevisionAttachmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mediaAsset`: Exposes CRUD operations for the **MediaAsset** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MediaAssets
      * const mediaAssets = await prisma.mediaAsset.findMany()
      * ```
      */
    get mediaAsset(): Prisma.MediaAssetDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.quiz`: Exposes CRUD operations for the **Quiz** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Quizzes
      * const quizzes = await prisma.quiz.findMany()
      * ```
      */
    get quiz(): Prisma.QuizDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.quizQuestion`: Exposes CRUD operations for the **QuizQuestion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more QuizQuestions
      * const quizQuestions = await prisma.quizQuestion.findMany()
      * ```
      */
    get quizQuestion(): Prisma.QuizQuestionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.quizOption`: Exposes CRUD operations for the **QuizOption** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more QuizOptions
      * const quizOptions = await prisma.quizOption.findMany()
      * ```
      */
    get quizOption(): Prisma.QuizOptionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.quizAttempt`: Exposes CRUD operations for the **QuizAttempt** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more QuizAttempts
      * const quizAttempts = await prisma.quizAttempt.findMany()
      * ```
      */
    get quizAttempt(): Prisma.QuizAttemptDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.quizAttemptAnswer`: Exposes CRUD operations for the **QuizAttemptAnswer** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more QuizAttemptAnswers
      * const quizAttemptAnswers = await prisma.quizAttemptAnswer.findMany()
      * ```
      */
    get quizAttemptAnswer(): Prisma.QuizAttemptAnswerDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.enrollment`: Exposes CRUD operations for the **Enrollment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Enrollments
      * const enrollments = await prisma.enrollment.findMany()
      * ```
      */
    get enrollment(): Prisma.EnrollmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.lessonProgress`: Exposes CRUD operations for the **LessonProgress** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more LessonProgresses
      * const lessonProgresses = await prisma.lessonProgress.findMany()
      * ```
      */
    get lessonProgress(): Prisma.LessonProgressDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.coupon`: Exposes CRUD operations for the **Coupon** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Coupons
      * const coupons = await prisma.coupon.findMany()
      * ```
      */
    get coupon(): Prisma.CouponDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.couponRedemption`: Exposes CRUD operations for the **CouponRedemption** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CouponRedemptions
      * const couponRedemptions = await prisma.couponRedemption.findMany()
      * ```
      */
    get couponRedemption(): Prisma.CouponRedemptionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.orderNumberCounter`: Exposes CRUD operations for the **OrderNumberCounter** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more OrderNumberCounters
      * const orderNumberCounters = await prisma.orderNumberCounter.findMany()
      * ```
      */
    get orderNumberCounter(): Prisma.OrderNumberCounterDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.order`: Exposes CRUD operations for the **Order** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Orders
      * const orders = await prisma.order.findMany()
      * ```
      */
    get order(): Prisma.OrderDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Payments
      * const payments = await prisma.payment.findMany()
      * ```
      */
    get payment(): Prisma.PaymentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.refund`: Exposes CRUD operations for the **Refund** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Refunds
      * const refunds = await prisma.refund.findMany()
      * ```
      */
    get refund(): Prisma.RefundDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.courseRevenueShare`: Exposes CRUD operations for the **CourseRevenueShare** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CourseRevenueShares
      * const courseRevenueShares = await prisma.courseRevenueShare.findMany()
      * ```
      */
    get courseRevenueShare(): Prisma.CourseRevenueShareDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.teacherEarning`: Exposes CRUD operations for the **TeacherEarning** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TeacherEarnings
      * const teacherEarnings = await prisma.teacherEarning.findMany()
      * ```
      */
    get teacherEarning(): Prisma.TeacherEarningDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.teacherPayout`: Exposes CRUD operations for the **TeacherPayout** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TeacherPayouts
      * const teacherPayouts = await prisma.teacherPayout.findMany()
      * ```
      */
    get teacherPayout(): Prisma.TeacherPayoutDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.transactionLog`: Exposes CRUD operations for the **TransactionLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TransactionLogs
      * const transactionLogs = await prisma.transactionLog.findMany()
      * ```
      */
    get transactionLog(): Prisma.TransactionLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.analyticsEvent`: Exposes CRUD operations for the **AnalyticsEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AnalyticsEvents
      * const analyticsEvents = await prisma.analyticsEvent.findMany()
      * ```
      */
    get analyticsEvent(): Prisma.AnalyticsEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.searchLog`: Exposes CRUD operations for the **SearchLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SearchLogs
      * const searchLogs = await prisma.searchLog.findMany()
      * ```
      */
    get searchLog(): Prisma.SearchLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.adSpend`: Exposes CRUD operations for the **AdSpend** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AdSpends
      * const adSpends = await prisma.adSpend.findMany()
      * ```
      */
    get adSpend(): Prisma.AdSpendDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.analyticsDailySource`: Exposes CRUD operations for the **AnalyticsDailySource** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AnalyticsDailySources
      * const analyticsDailySources = await prisma.analyticsDailySource.findMany()
      * ```
      */
    get analyticsDailySource(): Prisma.AnalyticsDailySourceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.analyticsDailyCourse`: Exposes CRUD operations for the **AnalyticsDailyCourse** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AnalyticsDailyCourses
      * const analyticsDailyCourses = await prisma.analyticsDailyCourse.findMany()
      * ```
      */
    get analyticsDailyCourse(): Prisma.AnalyticsDailyCourseDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.notificationLog`: Exposes CRUD operations for the **NotificationLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more NotificationLogs
      * const notificationLogs = await prisma.notificationLog.findMany()
      * ```
      */
    get notificationLog(): Prisma.NotificationLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.notificationSuppression`: Exposes CRUD operations for the **NotificationSuppression** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more NotificationSuppressions
      * const notificationSuppressions = await prisma.notificationSuppression.findMany()
      * ```
      */
    get notificationSuppression(): Prisma.NotificationSuppressionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more OutboxEvents
      * const outboxEvents = await prisma.outboxEvent.findMany()
      * ```
      */
    get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AuditLogs
      * const auditLogs = await prisma.auditLog.findMany()
      * ```
      */
    get auditLog(): Prisma.AuditLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.authEvent`: Exposes CRUD operations for the **AuthEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AuthEvents
      * const authEvents = await prisma.authEvent.findMany()
      * ```
      */
    get authEvent(): Prisma.AuthEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.paymentGatewayEvent`: Exposes CRUD operations for the **PaymentGatewayEvent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PaymentGatewayEvents
      * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany()
      * ```
      */
    get paymentGatewayEvent(): Prisma.PaymentGatewayEventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mediaAccessLog`: Exposes CRUD operations for the **MediaAccessLog** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MediaAccessLogs
      * const mediaAccessLogs = await prisma.mediaAccessLog.findMany()
      * ```
      */
    get mediaAccessLog(): Prisma.MediaAccessLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.courseReview`: Exposes CRUD operations for the **CourseReview** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CourseReviews
      * const courseReviews = await prisma.courseReview.findMany()
      * ```
      */
    get courseReview(): Prisma.CourseReviewDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.nodeRestoreRequest`: Exposes CRUD operations for the **NodeRestoreRequest** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more NodeRestoreRequests
      * const nodeRestoreRequests = await prisma.nodeRestoreRequest.findMany()
      * ```
      */
    get nodeRestoreRequest(): Prisma.NodeRestoreRequestDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.contactMessage`: Exposes CRUD operations for the **ContactMessage** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ContactMessages
      * const contactMessages = await prisma.contactMessage.findMany()
      * ```
      */
    get contactMessage(): Prisma.ContactMessageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
