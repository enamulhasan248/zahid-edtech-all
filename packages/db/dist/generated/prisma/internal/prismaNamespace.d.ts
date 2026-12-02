import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.ts";
import { type PrismaClient } from "./class.ts";
export type * from '../models.ts';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 7.10.1
 * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: runtime.DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: runtime.JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * Resolved type of the argument passed to the `PrismaClient` constructor.
 *
 * When called without a narrower options type (the common case), this resolves
 * to `PrismaClientOptions` directly, which produces a clear TypeScript error
 * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
 * the argument is missing or incomplete. When the user supplies a narrower
 * options type (e.g. via a literal), it falls back to `Subset` to keep
 * filtering out unknown properties.
 */
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly User: "User";
    readonly AuthSession: "AuthSession";
    readonly VerificationToken: "VerificationToken";
    readonly AttributionTouch: "AttributionTouch";
    readonly PlatformSetting: "PlatformSetting";
    readonly Course: "Course";
    readonly CourseSlugRedirect: "CourseSlugRedirect";
    readonly CourseTeacher: "CourseTeacher";
    readonly ContentNode: "ContentNode";
    readonly ContentRevision: "ContentRevision";
    readonly ContentRevisionAttachment: "ContentRevisionAttachment";
    readonly MediaAsset: "MediaAsset";
    readonly Quiz: "Quiz";
    readonly QuizQuestion: "QuizQuestion";
    readonly QuizOption: "QuizOption";
    readonly QuizAttempt: "QuizAttempt";
    readonly QuizAttemptAnswer: "QuizAttemptAnswer";
    readonly Enrollment: "Enrollment";
    readonly LessonProgress: "LessonProgress";
    readonly Coupon: "Coupon";
    readonly CouponRedemption: "CouponRedemption";
    readonly OrderNumberCounter: "OrderNumberCounter";
    readonly Order: "Order";
    readonly Payment: "Payment";
    readonly Refund: "Refund";
    readonly CourseRevenueShare: "CourseRevenueShare";
    readonly TeacherEarning: "TeacherEarning";
    readonly TeacherPayout: "TeacherPayout";
    readonly TransactionLog: "TransactionLog";
    readonly AnalyticsEvent: "AnalyticsEvent";
    readonly SearchLog: "SearchLog";
    readonly AdSpend: "AdSpend";
    readonly AnalyticsDailySource: "AnalyticsDailySource";
    readonly AnalyticsDailyCourse: "AnalyticsDailyCourse";
    readonly NotificationLog: "NotificationLog";
    readonly NotificationSuppression: "NotificationSuppression";
    readonly OutboxEvent: "OutboxEvent";
    readonly AuditLog: "AuditLog";
    readonly AuthEvent: "AuthEvent";
    readonly PaymentGatewayEvent: "PaymentGatewayEvent";
    readonly MediaAccessLog: "MediaAccessLog";
    readonly CourseReview: "CourseReview";
    readonly NodeRestoreRequest: "NodeRestoreRequest";
    readonly ContactMessage: "ContactMessage";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "user" | "authSession" | "verificationToken" | "attributionTouch" | "platformSetting" | "course" | "courseSlugRedirect" | "courseTeacher" | "contentNode" | "contentRevision" | "contentRevisionAttachment" | "mediaAsset" | "quiz" | "quizQuestion" | "quizOption" | "quizAttempt" | "quizAttemptAnswer" | "enrollment" | "lessonProgress" | "coupon" | "couponRedemption" | "orderNumberCounter" | "order" | "payment" | "refund" | "courseRevenueShare" | "teacherEarning" | "teacherPayout" | "transactionLog" | "analyticsEvent" | "searchLog" | "adSpend" | "analyticsDailySource" | "analyticsDailyCourse" | "notificationLog" | "notificationSuppression" | "outboxEvent" | "auditLog" | "authEvent" | "paymentGatewayEvent" | "mediaAccessLog" | "courseReview" | "nodeRestoreRequest" | "contactMessage";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        User: {
            payload: Prisma.$UserPayload<ExtArgs>;
            fields: Prisma.UserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findFirst: {
                    args: Prisma.UserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findMany: {
                    args: Prisma.UserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                create: {
                    args: Prisma.UserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                createMany: {
                    args: Prisma.UserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.UserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                update: {
                    args: Prisma.UserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                deleteMany: {
                    args: Prisma.UserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.UserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                aggregate: {
                    args: Prisma.UserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser>;
                };
                groupBy: {
                    args: Prisma.UserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserCountAggregateOutputType> | number;
                };
            };
        };
        AuthSession: {
            payload: Prisma.$AuthSessionPayload<ExtArgs>;
            fields: Prisma.AuthSessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuthSessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuthSessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                findFirst: {
                    args: Prisma.AuthSessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuthSessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                findMany: {
                    args: Prisma.AuthSessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>[];
                };
                create: {
                    args: Prisma.AuthSessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                createMany: {
                    args: Prisma.AuthSessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AuthSessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                update: {
                    args: Prisma.AuthSessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                deleteMany: {
                    args: Prisma.AuthSessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuthSessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AuthSessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                aggregate: {
                    args: Prisma.AuthSessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuthSession>;
                };
                groupBy: {
                    args: Prisma.AuthSessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuthSessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionCountAggregateOutputType> | number;
                };
            };
        };
        VerificationToken: {
            payload: Prisma.$VerificationTokenPayload<ExtArgs>;
            fields: Prisma.VerificationTokenFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.VerificationTokenFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.VerificationTokenFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                findFirst: {
                    args: Prisma.VerificationTokenFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.VerificationTokenFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                findMany: {
                    args: Prisma.VerificationTokenFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[];
                };
                create: {
                    args: Prisma.VerificationTokenCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                createMany: {
                    args: Prisma.VerificationTokenCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.VerificationTokenDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                update: {
                    args: Prisma.VerificationTokenUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                deleteMany: {
                    args: Prisma.VerificationTokenDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.VerificationTokenUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.VerificationTokenUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$VerificationTokenPayload>;
                };
                aggregate: {
                    args: Prisma.VerificationTokenAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateVerificationToken>;
                };
                groupBy: {
                    args: Prisma.VerificationTokenGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificationTokenGroupByOutputType>[];
                };
                count: {
                    args: Prisma.VerificationTokenCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificationTokenCountAggregateOutputType> | number;
                };
            };
        };
        AttributionTouch: {
            payload: Prisma.$AttributionTouchPayload<ExtArgs>;
            fields: Prisma.AttributionTouchFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttributionTouchFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttributionTouchFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                findFirst: {
                    args: Prisma.AttributionTouchFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttributionTouchFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                findMany: {
                    args: Prisma.AttributionTouchFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>[];
                };
                create: {
                    args: Prisma.AttributionTouchCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                createMany: {
                    args: Prisma.AttributionTouchCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AttributionTouchDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                update: {
                    args: Prisma.AttributionTouchUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                deleteMany: {
                    args: Prisma.AttributionTouchDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttributionTouchUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AttributionTouchUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttributionTouchPayload>;
                };
                aggregate: {
                    args: Prisma.AttributionTouchAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttributionTouch>;
                };
                groupBy: {
                    args: Prisma.AttributionTouchGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttributionTouchGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttributionTouchCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttributionTouchCountAggregateOutputType> | number;
                };
            };
        };
        PlatformSetting: {
            payload: Prisma.$PlatformSettingPayload<ExtArgs>;
            fields: Prisma.PlatformSettingFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlatformSettingFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlatformSettingFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                findFirst: {
                    args: Prisma.PlatformSettingFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlatformSettingFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                findMany: {
                    args: Prisma.PlatformSettingFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>[];
                };
                create: {
                    args: Prisma.PlatformSettingCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                createMany: {
                    args: Prisma.PlatformSettingCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PlatformSettingDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                update: {
                    args: Prisma.PlatformSettingUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                deleteMany: {
                    args: Prisma.PlatformSettingDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlatformSettingUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PlatformSettingUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlatformSettingPayload>;
                };
                aggregate: {
                    args: Prisma.PlatformSettingAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlatformSetting>;
                };
                groupBy: {
                    args: Prisma.PlatformSettingGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlatformSettingGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlatformSettingCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlatformSettingCountAggregateOutputType> | number;
                };
            };
        };
        Course: {
            payload: Prisma.$CoursePayload<ExtArgs>;
            fields: Prisma.CourseFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CourseFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CourseFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                findFirst: {
                    args: Prisma.CourseFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CourseFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                findMany: {
                    args: Prisma.CourseFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>[];
                };
                create: {
                    args: Prisma.CourseCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                createMany: {
                    args: Prisma.CourseCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CourseDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                update: {
                    args: Prisma.CourseUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                deleteMany: {
                    args: Prisma.CourseDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CourseUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CourseUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CoursePayload>;
                };
                aggregate: {
                    args: Prisma.CourseAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCourse>;
                };
                groupBy: {
                    args: Prisma.CourseGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CourseCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseCountAggregateOutputType> | number;
                };
            };
        };
        CourseSlugRedirect: {
            payload: Prisma.$CourseSlugRedirectPayload<ExtArgs>;
            fields: Prisma.CourseSlugRedirectFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CourseSlugRedirectFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CourseSlugRedirectFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                findFirst: {
                    args: Prisma.CourseSlugRedirectFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CourseSlugRedirectFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                findMany: {
                    args: Prisma.CourseSlugRedirectFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>[];
                };
                create: {
                    args: Prisma.CourseSlugRedirectCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                createMany: {
                    args: Prisma.CourseSlugRedirectCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CourseSlugRedirectDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                update: {
                    args: Prisma.CourseSlugRedirectUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                deleteMany: {
                    args: Prisma.CourseSlugRedirectDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CourseSlugRedirectUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CourseSlugRedirectUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseSlugRedirectPayload>;
                };
                aggregate: {
                    args: Prisma.CourseSlugRedirectAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCourseSlugRedirect>;
                };
                groupBy: {
                    args: Prisma.CourseSlugRedirectGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseSlugRedirectGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CourseSlugRedirectCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseSlugRedirectCountAggregateOutputType> | number;
                };
            };
        };
        CourseTeacher: {
            payload: Prisma.$CourseTeacherPayload<ExtArgs>;
            fields: Prisma.CourseTeacherFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CourseTeacherFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CourseTeacherFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                findFirst: {
                    args: Prisma.CourseTeacherFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CourseTeacherFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                findMany: {
                    args: Prisma.CourseTeacherFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>[];
                };
                create: {
                    args: Prisma.CourseTeacherCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                createMany: {
                    args: Prisma.CourseTeacherCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CourseTeacherDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                update: {
                    args: Prisma.CourseTeacherUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                deleteMany: {
                    args: Prisma.CourseTeacherDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CourseTeacherUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CourseTeacherUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseTeacherPayload>;
                };
                aggregate: {
                    args: Prisma.CourseTeacherAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCourseTeacher>;
                };
                groupBy: {
                    args: Prisma.CourseTeacherGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseTeacherGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CourseTeacherCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseTeacherCountAggregateOutputType> | number;
                };
            };
        };
        ContentNode: {
            payload: Prisma.$ContentNodePayload<ExtArgs>;
            fields: Prisma.ContentNodeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ContentNodeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ContentNodeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                findFirst: {
                    args: Prisma.ContentNodeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ContentNodeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                findMany: {
                    args: Prisma.ContentNodeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>[];
                };
                create: {
                    args: Prisma.ContentNodeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                createMany: {
                    args: Prisma.ContentNodeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ContentNodeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                update: {
                    args: Prisma.ContentNodeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                deleteMany: {
                    args: Prisma.ContentNodeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ContentNodeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ContentNodeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentNodePayload>;
                };
                aggregate: {
                    args: Prisma.ContentNodeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateContentNode>;
                };
                groupBy: {
                    args: Prisma.ContentNodeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentNodeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ContentNodeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentNodeCountAggregateOutputType> | number;
                };
            };
        };
        ContentRevision: {
            payload: Prisma.$ContentRevisionPayload<ExtArgs>;
            fields: Prisma.ContentRevisionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ContentRevisionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ContentRevisionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                findFirst: {
                    args: Prisma.ContentRevisionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ContentRevisionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                findMany: {
                    args: Prisma.ContentRevisionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>[];
                };
                create: {
                    args: Prisma.ContentRevisionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                createMany: {
                    args: Prisma.ContentRevisionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ContentRevisionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                update: {
                    args: Prisma.ContentRevisionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                deleteMany: {
                    args: Prisma.ContentRevisionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ContentRevisionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ContentRevisionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionPayload>;
                };
                aggregate: {
                    args: Prisma.ContentRevisionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateContentRevision>;
                };
                groupBy: {
                    args: Prisma.ContentRevisionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentRevisionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ContentRevisionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentRevisionCountAggregateOutputType> | number;
                };
            };
        };
        ContentRevisionAttachment: {
            payload: Prisma.$ContentRevisionAttachmentPayload<ExtArgs>;
            fields: Prisma.ContentRevisionAttachmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ContentRevisionAttachmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ContentRevisionAttachmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                findFirst: {
                    args: Prisma.ContentRevisionAttachmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ContentRevisionAttachmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                findMany: {
                    args: Prisma.ContentRevisionAttachmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>[];
                };
                create: {
                    args: Prisma.ContentRevisionAttachmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                createMany: {
                    args: Prisma.ContentRevisionAttachmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ContentRevisionAttachmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                update: {
                    args: Prisma.ContentRevisionAttachmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                deleteMany: {
                    args: Prisma.ContentRevisionAttachmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ContentRevisionAttachmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ContentRevisionAttachmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContentRevisionAttachmentPayload>;
                };
                aggregate: {
                    args: Prisma.ContentRevisionAttachmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateContentRevisionAttachment>;
                };
                groupBy: {
                    args: Prisma.ContentRevisionAttachmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentRevisionAttachmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ContentRevisionAttachmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContentRevisionAttachmentCountAggregateOutputType> | number;
                };
            };
        };
        MediaAsset: {
            payload: Prisma.$MediaAssetPayload<ExtArgs>;
            fields: Prisma.MediaAssetFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MediaAssetFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MediaAssetFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                findFirst: {
                    args: Prisma.MediaAssetFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MediaAssetFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                findMany: {
                    args: Prisma.MediaAssetFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>[];
                };
                create: {
                    args: Prisma.MediaAssetCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                createMany: {
                    args: Prisma.MediaAssetCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MediaAssetDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                update: {
                    args: Prisma.MediaAssetUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                deleteMany: {
                    args: Prisma.MediaAssetDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MediaAssetUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MediaAssetUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAssetPayload>;
                };
                aggregate: {
                    args: Prisma.MediaAssetAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMediaAsset>;
                };
                groupBy: {
                    args: Prisma.MediaAssetGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MediaAssetGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MediaAssetCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MediaAssetCountAggregateOutputType> | number;
                };
            };
        };
        Quiz: {
            payload: Prisma.$QuizPayload<ExtArgs>;
            fields: Prisma.QuizFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuizFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuizFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                findFirst: {
                    args: Prisma.QuizFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuizFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                findMany: {
                    args: Prisma.QuizFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>[];
                };
                create: {
                    args: Prisma.QuizCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                createMany: {
                    args: Prisma.QuizCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QuizDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                update: {
                    args: Prisma.QuizUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                deleteMany: {
                    args: Prisma.QuizDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuizUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QuizUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizPayload>;
                };
                aggregate: {
                    args: Prisma.QuizAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuiz>;
                };
                groupBy: {
                    args: Prisma.QuizGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuizCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizCountAggregateOutputType> | number;
                };
            };
        };
        QuizQuestion: {
            payload: Prisma.$QuizQuestionPayload<ExtArgs>;
            fields: Prisma.QuizQuestionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuizQuestionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuizQuestionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                findFirst: {
                    args: Prisma.QuizQuestionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuizQuestionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                findMany: {
                    args: Prisma.QuizQuestionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>[];
                };
                create: {
                    args: Prisma.QuizQuestionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                createMany: {
                    args: Prisma.QuizQuestionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QuizQuestionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                update: {
                    args: Prisma.QuizQuestionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                deleteMany: {
                    args: Prisma.QuizQuestionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuizQuestionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QuizQuestionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizQuestionPayload>;
                };
                aggregate: {
                    args: Prisma.QuizQuestionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuizQuestion>;
                };
                groupBy: {
                    args: Prisma.QuizQuestionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizQuestionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuizQuestionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizQuestionCountAggregateOutputType> | number;
                };
            };
        };
        QuizOption: {
            payload: Prisma.$QuizOptionPayload<ExtArgs>;
            fields: Prisma.QuizOptionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuizOptionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuizOptionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                findFirst: {
                    args: Prisma.QuizOptionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuizOptionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                findMany: {
                    args: Prisma.QuizOptionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>[];
                };
                create: {
                    args: Prisma.QuizOptionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                createMany: {
                    args: Prisma.QuizOptionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QuizOptionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                update: {
                    args: Prisma.QuizOptionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                deleteMany: {
                    args: Prisma.QuizOptionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuizOptionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QuizOptionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizOptionPayload>;
                };
                aggregate: {
                    args: Prisma.QuizOptionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuizOption>;
                };
                groupBy: {
                    args: Prisma.QuizOptionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizOptionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuizOptionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizOptionCountAggregateOutputType> | number;
                };
            };
        };
        QuizAttempt: {
            payload: Prisma.$QuizAttemptPayload<ExtArgs>;
            fields: Prisma.QuizAttemptFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuizAttemptFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuizAttemptFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                findFirst: {
                    args: Prisma.QuizAttemptFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuizAttemptFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                findMany: {
                    args: Prisma.QuizAttemptFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>[];
                };
                create: {
                    args: Prisma.QuizAttemptCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                createMany: {
                    args: Prisma.QuizAttemptCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QuizAttemptDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                update: {
                    args: Prisma.QuizAttemptUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                deleteMany: {
                    args: Prisma.QuizAttemptDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuizAttemptUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QuizAttemptUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptPayload>;
                };
                aggregate: {
                    args: Prisma.QuizAttemptAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuizAttempt>;
                };
                groupBy: {
                    args: Prisma.QuizAttemptGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizAttemptGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuizAttemptCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizAttemptCountAggregateOutputType> | number;
                };
            };
        };
        QuizAttemptAnswer: {
            payload: Prisma.$QuizAttemptAnswerPayload<ExtArgs>;
            fields: Prisma.QuizAttemptAnswerFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuizAttemptAnswerFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuizAttemptAnswerFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                findFirst: {
                    args: Prisma.QuizAttemptAnswerFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuizAttemptAnswerFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                findMany: {
                    args: Prisma.QuizAttemptAnswerFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>[];
                };
                create: {
                    args: Prisma.QuizAttemptAnswerCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                createMany: {
                    args: Prisma.QuizAttemptAnswerCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.QuizAttemptAnswerDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                update: {
                    args: Prisma.QuizAttemptAnswerUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                deleteMany: {
                    args: Prisma.QuizAttemptAnswerDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuizAttemptAnswerUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.QuizAttemptAnswerUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuizAttemptAnswerPayload>;
                };
                aggregate: {
                    args: Prisma.QuizAttemptAnswerAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuizAttemptAnswer>;
                };
                groupBy: {
                    args: Prisma.QuizAttemptAnswerGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizAttemptAnswerGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuizAttemptAnswerCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuizAttemptAnswerCountAggregateOutputType> | number;
                };
            };
        };
        Enrollment: {
            payload: Prisma.$EnrollmentPayload<ExtArgs>;
            fields: Prisma.EnrollmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EnrollmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EnrollmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                findFirst: {
                    args: Prisma.EnrollmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EnrollmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                findMany: {
                    args: Prisma.EnrollmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>[];
                };
                create: {
                    args: Prisma.EnrollmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                createMany: {
                    args: Prisma.EnrollmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.EnrollmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                update: {
                    args: Prisma.EnrollmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                deleteMany: {
                    args: Prisma.EnrollmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EnrollmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.EnrollmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EnrollmentPayload>;
                };
                aggregate: {
                    args: Prisma.EnrollmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEnrollment>;
                };
                groupBy: {
                    args: Prisma.EnrollmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EnrollmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EnrollmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EnrollmentCountAggregateOutputType> | number;
                };
            };
        };
        LessonProgress: {
            payload: Prisma.$LessonProgressPayload<ExtArgs>;
            fields: Prisma.LessonProgressFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LessonProgressFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LessonProgressFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                findFirst: {
                    args: Prisma.LessonProgressFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LessonProgressFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                findMany: {
                    args: Prisma.LessonProgressFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>[];
                };
                create: {
                    args: Prisma.LessonProgressCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                createMany: {
                    args: Prisma.LessonProgressCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.LessonProgressDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                update: {
                    args: Prisma.LessonProgressUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                deleteMany: {
                    args: Prisma.LessonProgressDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LessonProgressUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.LessonProgressUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LessonProgressPayload>;
                };
                aggregate: {
                    args: Prisma.LessonProgressAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLessonProgress>;
                };
                groupBy: {
                    args: Prisma.LessonProgressGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LessonProgressGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LessonProgressCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LessonProgressCountAggregateOutputType> | number;
                };
            };
        };
        Coupon: {
            payload: Prisma.$CouponPayload<ExtArgs>;
            fields: Prisma.CouponFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CouponFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CouponFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                findFirst: {
                    args: Prisma.CouponFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CouponFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                findMany: {
                    args: Prisma.CouponFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>[];
                };
                create: {
                    args: Prisma.CouponCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                createMany: {
                    args: Prisma.CouponCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CouponDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                update: {
                    args: Prisma.CouponUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                deleteMany: {
                    args: Prisma.CouponDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CouponUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CouponUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponPayload>;
                };
                aggregate: {
                    args: Prisma.CouponAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCoupon>;
                };
                groupBy: {
                    args: Prisma.CouponGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CouponGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CouponCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CouponCountAggregateOutputType> | number;
                };
            };
        };
        CouponRedemption: {
            payload: Prisma.$CouponRedemptionPayload<ExtArgs>;
            fields: Prisma.CouponRedemptionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CouponRedemptionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CouponRedemptionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                findFirst: {
                    args: Prisma.CouponRedemptionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CouponRedemptionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                findMany: {
                    args: Prisma.CouponRedemptionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>[];
                };
                create: {
                    args: Prisma.CouponRedemptionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                createMany: {
                    args: Prisma.CouponRedemptionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CouponRedemptionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                update: {
                    args: Prisma.CouponRedemptionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                deleteMany: {
                    args: Prisma.CouponRedemptionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CouponRedemptionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CouponRedemptionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CouponRedemptionPayload>;
                };
                aggregate: {
                    args: Prisma.CouponRedemptionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCouponRedemption>;
                };
                groupBy: {
                    args: Prisma.CouponRedemptionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CouponRedemptionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CouponRedemptionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CouponRedemptionCountAggregateOutputType> | number;
                };
            };
        };
        OrderNumberCounter: {
            payload: Prisma.$OrderNumberCounterPayload<ExtArgs>;
            fields: Prisma.OrderNumberCounterFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OrderNumberCounterFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OrderNumberCounterFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                findFirst: {
                    args: Prisma.OrderNumberCounterFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OrderNumberCounterFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                findMany: {
                    args: Prisma.OrderNumberCounterFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>[];
                };
                create: {
                    args: Prisma.OrderNumberCounterCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                createMany: {
                    args: Prisma.OrderNumberCounterCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.OrderNumberCounterDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                update: {
                    args: Prisma.OrderNumberCounterUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                deleteMany: {
                    args: Prisma.OrderNumberCounterDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OrderNumberCounterUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.OrderNumberCounterUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderNumberCounterPayload>;
                };
                aggregate: {
                    args: Prisma.OrderNumberCounterAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOrderNumberCounter>;
                };
                groupBy: {
                    args: Prisma.OrderNumberCounterGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OrderNumberCounterGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OrderNumberCounterCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OrderNumberCounterCountAggregateOutputType> | number;
                };
            };
        };
        Order: {
            payload: Prisma.$OrderPayload<ExtArgs>;
            fields: Prisma.OrderFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OrderFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                findFirst: {
                    args: Prisma.OrderFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                findMany: {
                    args: Prisma.OrderFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>[];
                };
                create: {
                    args: Prisma.OrderCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                createMany: {
                    args: Prisma.OrderCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.OrderDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                update: {
                    args: Prisma.OrderUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                deleteMany: {
                    args: Prisma.OrderDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OrderUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.OrderUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OrderPayload>;
                };
                aggregate: {
                    args: Prisma.OrderAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOrder>;
                };
                groupBy: {
                    args: Prisma.OrderGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OrderGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OrderCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OrderCountAggregateOutputType> | number;
                };
            };
        };
        Payment: {
            payload: Prisma.$PaymentPayload<ExtArgs>;
            fields: Prisma.PaymentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findMany: {
                    args: Prisma.PaymentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>[];
                };
                create: {
                    args: Prisma.PaymentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                createMany: {
                    args: Prisma.PaymentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PaymentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                update: {
                    args: Prisma.PaymentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PaymentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayment>;
                };
                groupBy: {
                    args: Prisma.PaymentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentCountAggregateOutputType> | number;
                };
            };
        };
        Refund: {
            payload: Prisma.$RefundPayload<ExtArgs>;
            fields: Prisma.RefundFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RefundFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RefundFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                findFirst: {
                    args: Prisma.RefundFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RefundFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                findMany: {
                    args: Prisma.RefundFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>[];
                };
                create: {
                    args: Prisma.RefundCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                createMany: {
                    args: Prisma.RefundCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.RefundDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                update: {
                    args: Prisma.RefundUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                deleteMany: {
                    args: Prisma.RefundDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RefundUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.RefundUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RefundPayload>;
                };
                aggregate: {
                    args: Prisma.RefundAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRefund>;
                };
                groupBy: {
                    args: Prisma.RefundGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RefundGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RefundCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RefundCountAggregateOutputType> | number;
                };
            };
        };
        CourseRevenueShare: {
            payload: Prisma.$CourseRevenueSharePayload<ExtArgs>;
            fields: Prisma.CourseRevenueShareFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CourseRevenueShareFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CourseRevenueShareFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                findFirst: {
                    args: Prisma.CourseRevenueShareFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CourseRevenueShareFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                findMany: {
                    args: Prisma.CourseRevenueShareFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>[];
                };
                create: {
                    args: Prisma.CourseRevenueShareCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                createMany: {
                    args: Prisma.CourseRevenueShareCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CourseRevenueShareDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                update: {
                    args: Prisma.CourseRevenueShareUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                deleteMany: {
                    args: Prisma.CourseRevenueShareDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CourseRevenueShareUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CourseRevenueShareUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseRevenueSharePayload>;
                };
                aggregate: {
                    args: Prisma.CourseRevenueShareAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCourseRevenueShare>;
                };
                groupBy: {
                    args: Prisma.CourseRevenueShareGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseRevenueShareGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CourseRevenueShareCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseRevenueShareCountAggregateOutputType> | number;
                };
            };
        };
        TeacherEarning: {
            payload: Prisma.$TeacherEarningPayload<ExtArgs>;
            fields: Prisma.TeacherEarningFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TeacherEarningFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TeacherEarningFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                findFirst: {
                    args: Prisma.TeacherEarningFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TeacherEarningFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                findMany: {
                    args: Prisma.TeacherEarningFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>[];
                };
                create: {
                    args: Prisma.TeacherEarningCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                createMany: {
                    args: Prisma.TeacherEarningCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TeacherEarningDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                update: {
                    args: Prisma.TeacherEarningUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                deleteMany: {
                    args: Prisma.TeacherEarningDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TeacherEarningUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TeacherEarningUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherEarningPayload>;
                };
                aggregate: {
                    args: Prisma.TeacherEarningAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTeacherEarning>;
                };
                groupBy: {
                    args: Prisma.TeacherEarningGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeacherEarningGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TeacherEarningCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeacherEarningCountAggregateOutputType> | number;
                };
            };
        };
        TeacherPayout: {
            payload: Prisma.$TeacherPayoutPayload<ExtArgs>;
            fields: Prisma.TeacherPayoutFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TeacherPayoutFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TeacherPayoutFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                findFirst: {
                    args: Prisma.TeacherPayoutFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TeacherPayoutFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                findMany: {
                    args: Prisma.TeacherPayoutFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>[];
                };
                create: {
                    args: Prisma.TeacherPayoutCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                createMany: {
                    args: Prisma.TeacherPayoutCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TeacherPayoutDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                update: {
                    args: Prisma.TeacherPayoutUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                deleteMany: {
                    args: Prisma.TeacherPayoutDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TeacherPayoutUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TeacherPayoutUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeacherPayoutPayload>;
                };
                aggregate: {
                    args: Prisma.TeacherPayoutAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTeacherPayout>;
                };
                groupBy: {
                    args: Prisma.TeacherPayoutGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeacherPayoutGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TeacherPayoutCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeacherPayoutCountAggregateOutputType> | number;
                };
            };
        };
        TransactionLog: {
            payload: Prisma.$TransactionLogPayload<ExtArgs>;
            fields: Prisma.TransactionLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TransactionLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TransactionLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                findFirst: {
                    args: Prisma.TransactionLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TransactionLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                findMany: {
                    args: Prisma.TransactionLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>[];
                };
                create: {
                    args: Prisma.TransactionLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                createMany: {
                    args: Prisma.TransactionLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.TransactionLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                update: {
                    args: Prisma.TransactionLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                deleteMany: {
                    args: Prisma.TransactionLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TransactionLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.TransactionLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TransactionLogPayload>;
                };
                aggregate: {
                    args: Prisma.TransactionLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTransactionLog>;
                };
                groupBy: {
                    args: Prisma.TransactionLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TransactionLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TransactionLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TransactionLogCountAggregateOutputType> | number;
                };
            };
        };
        AnalyticsEvent: {
            payload: Prisma.$AnalyticsEventPayload<ExtArgs>;
            fields: Prisma.AnalyticsEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AnalyticsEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AnalyticsEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                findFirst: {
                    args: Prisma.AnalyticsEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AnalyticsEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                findMany: {
                    args: Prisma.AnalyticsEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>[];
                };
                create: {
                    args: Prisma.AnalyticsEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                createMany: {
                    args: Prisma.AnalyticsEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AnalyticsEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                update: {
                    args: Prisma.AnalyticsEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                deleteMany: {
                    args: Prisma.AnalyticsEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AnalyticsEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AnalyticsEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsEventPayload>;
                };
                aggregate: {
                    args: Prisma.AnalyticsEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAnalyticsEvent>;
                };
                groupBy: {
                    args: Prisma.AnalyticsEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AnalyticsEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsEventCountAggregateOutputType> | number;
                };
            };
        };
        SearchLog: {
            payload: Prisma.$SearchLogPayload<ExtArgs>;
            fields: Prisma.SearchLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SearchLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SearchLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                findFirst: {
                    args: Prisma.SearchLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SearchLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                findMany: {
                    args: Prisma.SearchLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>[];
                };
                create: {
                    args: Prisma.SearchLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                createMany: {
                    args: Prisma.SearchLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.SearchLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                update: {
                    args: Prisma.SearchLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                deleteMany: {
                    args: Prisma.SearchLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SearchLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.SearchLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SearchLogPayload>;
                };
                aggregate: {
                    args: Prisma.SearchLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSearchLog>;
                };
                groupBy: {
                    args: Prisma.SearchLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SearchLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SearchLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SearchLogCountAggregateOutputType> | number;
                };
            };
        };
        AdSpend: {
            payload: Prisma.$AdSpendPayload<ExtArgs>;
            fields: Prisma.AdSpendFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AdSpendFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AdSpendFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                findFirst: {
                    args: Prisma.AdSpendFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AdSpendFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                findMany: {
                    args: Prisma.AdSpendFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>[];
                };
                create: {
                    args: Prisma.AdSpendCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                createMany: {
                    args: Prisma.AdSpendCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AdSpendDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                update: {
                    args: Prisma.AdSpendUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                deleteMany: {
                    args: Prisma.AdSpendDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AdSpendUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AdSpendUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdSpendPayload>;
                };
                aggregate: {
                    args: Prisma.AdSpendAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAdSpend>;
                };
                groupBy: {
                    args: Prisma.AdSpendGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdSpendGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AdSpendCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdSpendCountAggregateOutputType> | number;
                };
            };
        };
        AnalyticsDailySource: {
            payload: Prisma.$AnalyticsDailySourcePayload<ExtArgs>;
            fields: Prisma.AnalyticsDailySourceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AnalyticsDailySourceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AnalyticsDailySourceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                findFirst: {
                    args: Prisma.AnalyticsDailySourceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AnalyticsDailySourceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                findMany: {
                    args: Prisma.AnalyticsDailySourceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>[];
                };
                create: {
                    args: Prisma.AnalyticsDailySourceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                createMany: {
                    args: Prisma.AnalyticsDailySourceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AnalyticsDailySourceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                update: {
                    args: Prisma.AnalyticsDailySourceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                deleteMany: {
                    args: Prisma.AnalyticsDailySourceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AnalyticsDailySourceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AnalyticsDailySourceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailySourcePayload>;
                };
                aggregate: {
                    args: Prisma.AnalyticsDailySourceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAnalyticsDailySource>;
                };
                groupBy: {
                    args: Prisma.AnalyticsDailySourceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsDailySourceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AnalyticsDailySourceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsDailySourceCountAggregateOutputType> | number;
                };
            };
        };
        AnalyticsDailyCourse: {
            payload: Prisma.$AnalyticsDailyCoursePayload<ExtArgs>;
            fields: Prisma.AnalyticsDailyCourseFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AnalyticsDailyCourseFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AnalyticsDailyCourseFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                findFirst: {
                    args: Prisma.AnalyticsDailyCourseFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AnalyticsDailyCourseFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                findMany: {
                    args: Prisma.AnalyticsDailyCourseFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>[];
                };
                create: {
                    args: Prisma.AnalyticsDailyCourseCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                createMany: {
                    args: Prisma.AnalyticsDailyCourseCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AnalyticsDailyCourseDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                update: {
                    args: Prisma.AnalyticsDailyCourseUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                deleteMany: {
                    args: Prisma.AnalyticsDailyCourseDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AnalyticsDailyCourseUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AnalyticsDailyCourseUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AnalyticsDailyCoursePayload>;
                };
                aggregate: {
                    args: Prisma.AnalyticsDailyCourseAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAnalyticsDailyCourse>;
                };
                groupBy: {
                    args: Prisma.AnalyticsDailyCourseGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsDailyCourseGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AnalyticsDailyCourseCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AnalyticsDailyCourseCountAggregateOutputType> | number;
                };
            };
        };
        NotificationLog: {
            payload: Prisma.$NotificationLogPayload<ExtArgs>;
            fields: Prisma.NotificationLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NotificationLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NotificationLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                findFirst: {
                    args: Prisma.NotificationLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NotificationLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                findMany: {
                    args: Prisma.NotificationLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>[];
                };
                create: {
                    args: Prisma.NotificationLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                createMany: {
                    args: Prisma.NotificationLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.NotificationLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                update: {
                    args: Prisma.NotificationLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                deleteMany: {
                    args: Prisma.NotificationLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NotificationLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.NotificationLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationLogPayload>;
                };
                aggregate: {
                    args: Prisma.NotificationLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNotificationLog>;
                };
                groupBy: {
                    args: Prisma.NotificationLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NotificationLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationLogCountAggregateOutputType> | number;
                };
            };
        };
        NotificationSuppression: {
            payload: Prisma.$NotificationSuppressionPayload<ExtArgs>;
            fields: Prisma.NotificationSuppressionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NotificationSuppressionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NotificationSuppressionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                findFirst: {
                    args: Prisma.NotificationSuppressionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NotificationSuppressionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                findMany: {
                    args: Prisma.NotificationSuppressionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>[];
                };
                create: {
                    args: Prisma.NotificationSuppressionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                createMany: {
                    args: Prisma.NotificationSuppressionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.NotificationSuppressionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                update: {
                    args: Prisma.NotificationSuppressionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                deleteMany: {
                    args: Prisma.NotificationSuppressionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NotificationSuppressionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.NotificationSuppressionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NotificationSuppressionPayload>;
                };
                aggregate: {
                    args: Prisma.NotificationSuppressionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNotificationSuppression>;
                };
                groupBy: {
                    args: Prisma.NotificationSuppressionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationSuppressionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NotificationSuppressionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationSuppressionCountAggregateOutputType> | number;
                };
            };
        };
        OutboxEvent: {
            payload: Prisma.$OutboxEventPayload<ExtArgs>;
            fields: Prisma.OutboxEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                findFirst: {
                    args: Prisma.OutboxEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                findMany: {
                    args: Prisma.OutboxEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>[];
                };
                create: {
                    args: Prisma.OutboxEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                createMany: {
                    args: Prisma.OutboxEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.OutboxEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                update: {
                    args: Prisma.OutboxEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                deleteMany: {
                    args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.OutboxEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$OutboxEventPayload>;
                };
                aggregate: {
                    args: Prisma.OutboxEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOutboxEvent>;
                };
                groupBy: {
                    args: Prisma.OutboxEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OutboxEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.OutboxEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.OutboxEventCountAggregateOutputType> | number;
                };
            };
        };
        AuditLog: {
            payload: Prisma.$AuditLogPayload<ExtArgs>;
            fields: Prisma.AuditLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuditLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findFirst: {
                    args: Prisma.AuditLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findMany: {
                    args: Prisma.AuditLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>[];
                };
                create: {
                    args: Prisma.AuditLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                createMany: {
                    args: Prisma.AuditLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AuditLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                update: {
                    args: Prisma.AuditLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                deleteMany: {
                    args: Prisma.AuditLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuditLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AuditLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                aggregate: {
                    args: Prisma.AuditLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuditLog>;
                };
                groupBy: {
                    args: Prisma.AuditLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuditLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogCountAggregateOutputType> | number;
                };
            };
        };
        AuthEvent: {
            payload: Prisma.$AuthEventPayload<ExtArgs>;
            fields: Prisma.AuthEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuthEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuthEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                findFirst: {
                    args: Prisma.AuthEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuthEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                findMany: {
                    args: Prisma.AuthEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>[];
                };
                create: {
                    args: Prisma.AuthEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                createMany: {
                    args: Prisma.AuthEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.AuthEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                update: {
                    args: Prisma.AuthEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                deleteMany: {
                    args: Prisma.AuthEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuthEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.AuthEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthEventPayload>;
                };
                aggregate: {
                    args: Prisma.AuthEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuthEvent>;
                };
                groupBy: {
                    args: Prisma.AuthEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuthEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthEventCountAggregateOutputType> | number;
                };
            };
        };
        PaymentGatewayEvent: {
            payload: Prisma.$PaymentGatewayEventPayload<ExtArgs>;
            fields: Prisma.PaymentGatewayEventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentGatewayEventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentGatewayEventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                findMany: {
                    args: Prisma.PaymentGatewayEventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>[];
                };
                create: {
                    args: Prisma.PaymentGatewayEventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                createMany: {
                    args: Prisma.PaymentGatewayEventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.PaymentGatewayEventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                update: {
                    args: Prisma.PaymentGatewayEventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentGatewayEventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentGatewayEventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.PaymentGatewayEventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentGatewayEventPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentGatewayEventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePaymentGatewayEvent>;
                };
                groupBy: {
                    args: Prisma.PaymentGatewayEventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentGatewayEventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentGatewayEventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentGatewayEventCountAggregateOutputType> | number;
                };
            };
        };
        MediaAccessLog: {
            payload: Prisma.$MediaAccessLogPayload<ExtArgs>;
            fields: Prisma.MediaAccessLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MediaAccessLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MediaAccessLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                findFirst: {
                    args: Prisma.MediaAccessLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MediaAccessLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                findMany: {
                    args: Prisma.MediaAccessLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>[];
                };
                create: {
                    args: Prisma.MediaAccessLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                createMany: {
                    args: Prisma.MediaAccessLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.MediaAccessLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                update: {
                    args: Prisma.MediaAccessLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                deleteMany: {
                    args: Prisma.MediaAccessLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MediaAccessLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.MediaAccessLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MediaAccessLogPayload>;
                };
                aggregate: {
                    args: Prisma.MediaAccessLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMediaAccessLog>;
                };
                groupBy: {
                    args: Prisma.MediaAccessLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MediaAccessLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MediaAccessLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MediaAccessLogCountAggregateOutputType> | number;
                };
            };
        };
        CourseReview: {
            payload: Prisma.$CourseReviewPayload<ExtArgs>;
            fields: Prisma.CourseReviewFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CourseReviewFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CourseReviewFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                findFirst: {
                    args: Prisma.CourseReviewFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CourseReviewFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                findMany: {
                    args: Prisma.CourseReviewFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>[];
                };
                create: {
                    args: Prisma.CourseReviewCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                createMany: {
                    args: Prisma.CourseReviewCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.CourseReviewDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                update: {
                    args: Prisma.CourseReviewUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                deleteMany: {
                    args: Prisma.CourseReviewDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CourseReviewUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.CourseReviewUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CourseReviewPayload>;
                };
                aggregate: {
                    args: Prisma.CourseReviewAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCourseReview>;
                };
                groupBy: {
                    args: Prisma.CourseReviewGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseReviewGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CourseReviewCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CourseReviewCountAggregateOutputType> | number;
                };
            };
        };
        NodeRestoreRequest: {
            payload: Prisma.$NodeRestoreRequestPayload<ExtArgs>;
            fields: Prisma.NodeRestoreRequestFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NodeRestoreRequestFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NodeRestoreRequestFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                findFirst: {
                    args: Prisma.NodeRestoreRequestFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NodeRestoreRequestFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                findMany: {
                    args: Prisma.NodeRestoreRequestFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>[];
                };
                create: {
                    args: Prisma.NodeRestoreRequestCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                createMany: {
                    args: Prisma.NodeRestoreRequestCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.NodeRestoreRequestDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                update: {
                    args: Prisma.NodeRestoreRequestUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                deleteMany: {
                    args: Prisma.NodeRestoreRequestDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NodeRestoreRequestUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.NodeRestoreRequestUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NodeRestoreRequestPayload>;
                };
                aggregate: {
                    args: Prisma.NodeRestoreRequestAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNodeRestoreRequest>;
                };
                groupBy: {
                    args: Prisma.NodeRestoreRequestGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NodeRestoreRequestGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NodeRestoreRequestCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NodeRestoreRequestCountAggregateOutputType> | number;
                };
            };
        };
        ContactMessage: {
            payload: Prisma.$ContactMessagePayload<ExtArgs>;
            fields: Prisma.ContactMessageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ContactMessageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ContactMessageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                findFirst: {
                    args: Prisma.ContactMessageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ContactMessageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                findMany: {
                    args: Prisma.ContactMessageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>[];
                };
                create: {
                    args: Prisma.ContactMessageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                createMany: {
                    args: Prisma.ContactMessageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ContactMessageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                update: {
                    args: Prisma.ContactMessageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                deleteMany: {
                    args: Prisma.ContactMessageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ContactMessageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ContactMessageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ContactMessagePayload>;
                };
                aggregate: {
                    args: Prisma.ContactMessageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateContactMessage>;
                };
                groupBy: {
                    args: Prisma.ContactMessageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContactMessageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ContactMessageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ContactMessageCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly emailNormalized: "emailNormalized";
    readonly emailVerifiedAt: "emailVerifiedAt";
    readonly passwordHash: "passwordHash";
    readonly passwordChangedAt: "passwordChangedAt";
    readonly mustChangePassword: "mustChangePassword";
    readonly tempPasswordExpiresAt: "tempPasswordExpiresAt";
    readonly fullName: "fullName";
    readonly phone: "phone";
    readonly phoneVerifiedAt: "phoneVerifiedAt";
    readonly verifiedPhone: "verifiedPhone";
    readonly role: "role";
    readonly status: "status";
    readonly statusReason: "statusReason";
    readonly preferredLocale: "preferredLocale";
    readonly bio: "bio";
    readonly headline: "headline";
    readonly avatarMediaId: "avatarMediaId";
    readonly failedLoginCount: "failedLoginCount";
    readonly lockedUntil: "lockedUntil";
    readonly lastLoginAt: "lastLoginAt";
    readonly firstTouchId: "firstTouchId";
    readonly signupTouchId: "signupTouchId";
    readonly createdById: "createdById";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const AuthSessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly familyId: "familyId";
    readonly tokenHash: "tokenHash";
    readonly rotatedFromId: "rotatedFromId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly expiresAt: "expiresAt";
    readonly lastUsedAt: "lastUsedAt";
    readonly revokedAt: "revokedAt";
    readonly revokeReason: "revokeReason";
    readonly createdAt: "createdAt";
};
export type AuthSessionScalarFieldEnum = (typeof AuthSessionScalarFieldEnum)[keyof typeof AuthSessionScalarFieldEnum];
export declare const VerificationTokenScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly purpose: "purpose";
    readonly channel: "channel";
    readonly target: "target";
    readonly tokenHash: "tokenHash";
    readonly attempts: "attempts";
    readonly maxAttempts: "maxAttempts";
    readonly expiresAt: "expiresAt";
    readonly consumedAt: "consumedAt";
    readonly invalidatedAt: "invalidatedAt";
    readonly liveGuard: "liveGuard";
    readonly createdAt: "createdAt";
};
export type VerificationTokenScalarFieldEnum = (typeof VerificationTokenScalarFieldEnum)[keyof typeof VerificationTokenScalarFieldEnum];
export declare const AttributionTouchScalarFieldEnum: {
    readonly id: "id";
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
    readonly channel: "channel";
    readonly utmSource: "utmSource";
    readonly utmMedium: "utmMedium";
    readonly utmCampaign: "utmCampaign";
    readonly utmContent: "utmContent";
    readonly utmTerm: "utmTerm";
    readonly fbclid: "fbclid";
    readonly gclid: "gclid";
    readonly ttclid: "ttclid";
    readonly referrer: "referrer";
    readonly landingPath: "landingPath";
    readonly ipHash: "ipHash";
    readonly userAgent: "userAgent";
    readonly occurredAt: "occurredAt";
};
export type AttributionTouchScalarFieldEnum = (typeof AttributionTouchScalarFieldEnum)[keyof typeof AttributionTouchScalarFieldEnum];
export declare const PlatformSettingScalarFieldEnum: {
    readonly key: "key";
    readonly value: "value";
    readonly description: "description";
    readonly updatedById: "updatedById";
    readonly updatedAt: "updatedAt";
};
export type PlatformSettingScalarFieldEnum = (typeof PlatformSettingScalarFieldEnum)[keyof typeof PlatformSettingScalarFieldEnum];
export declare const CourseScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly title: "title";
    readonly subtitle: "subtitle";
    readonly overview: "overview";
    readonly language: "language";
    readonly thumbnailMediaId: "thumbnailMediaId";
    readonly price: "price";
    readonly currency: "currency";
    readonly status: "status";
    readonly courseAdminId: "courseAdminId";
    readonly publishedAt: "publishedAt";
    readonly firstPublishedAt: "firstPublishedAt";
    readonly createdById: "createdById";
    readonly deletedAt: "deletedAt";
    readonly deletedById: "deletedById";
    readonly deleteReason: "deleteReason";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CourseScalarFieldEnum = (typeof CourseScalarFieldEnum)[keyof typeof CourseScalarFieldEnum];
export declare const CourseSlugRedirectScalarFieldEnum: {
    readonly id: "id";
    readonly oldSlug: "oldSlug";
    readonly courseId: "courseId";
    readonly createdAt: "createdAt";
};
export type CourseSlugRedirectScalarFieldEnum = (typeof CourseSlugRedirectScalarFieldEnum)[keyof typeof CourseSlugRedirectScalarFieldEnum];
export declare const CourseTeacherScalarFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly userId: "userId";
    readonly status: "status";
    readonly showOnCoursePage: "showOnCoursePage";
    readonly displayOrder: "displayOrder";
    readonly addedById: "addedById";
    readonly addedAt: "addedAt";
    readonly removedById: "removedById";
    readonly removedAt: "removedAt";
    readonly updatedAt: "updatedAt";
};
export type CourseTeacherScalarFieldEnum = (typeof CourseTeacherScalarFieldEnum)[keyof typeof CourseTeacherScalarFieldEnum];
export declare const ContentNodeScalarFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly parentId: "parentId";
    readonly nodeType: "nodeType";
    readonly depth: "depth";
    readonly siblingScope: "siblingScope";
    readonly sortKey: "sortKey";
    readonly title: "title";
    readonly status: "status";
    readonly isFreePreview: "isFreePreview";
    readonly publishedAt: "publishedAt";
    readonly firstPublishedAt: "firstPublishedAt";
    readonly createdById: "createdById";
    readonly updatedById: "updatedById";
    readonly deletedAt: "deletedAt";
    readonly deletedById: "deletedById";
    readonly deleteBatchId: "deleteBatchId";
    readonly aliveGuard: "aliveGuard";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ContentNodeScalarFieldEnum = (typeof ContentNodeScalarFieldEnum)[keyof typeof ContentNodeScalarFieldEnum];
export declare const ContentRevisionScalarFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly revisionNo: "revisionNo";
    readonly status: "status";
    readonly contentKind: "contentKind";
    readonly title: "title";
    readonly body: "body";
    readonly mediaAssetId: "mediaAssetId";
    readonly estimatedMinutes: "estimatedMinutes";
    readonly createdById: "createdById";
    readonly updatedById: "updatedById";
    readonly publishedAt: "publishedAt";
    readonly publishedById: "publishedById";
    readonly supersededAt: "supersededAt";
    readonly draftGuard: "draftGuard";
    readonly publishedGuard: "publishedGuard";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ContentRevisionScalarFieldEnum = (typeof ContentRevisionScalarFieldEnum)[keyof typeof ContentRevisionScalarFieldEnum];
export declare const ContentRevisionAttachmentScalarFieldEnum: {
    readonly id: "id";
    readonly revisionId: "revisionId";
    readonly mediaAssetId: "mediaAssetId";
    readonly label: "label";
    readonly sortOrder: "sortOrder";
    readonly createdAt: "createdAt";
};
export type ContentRevisionAttachmentScalarFieldEnum = (typeof ContentRevisionAttachmentScalarFieldEnum)[keyof typeof ContentRevisionAttachmentScalarFieldEnum];
export declare const MediaAssetScalarFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly kind: "kind";
    readonly provider: "provider";
    readonly storageKey: "storageKey";
    readonly bucket: "bucket";
    readonly originalFilename: "originalFilename";
    readonly mimeType: "mimeType";
    readonly sizeBytes: "sizeBytes";
    readonly checksumSha256: "checksumSha256";
    readonly durationSeconds: "durationSeconds";
    readonly pageCount: "pageCount";
    readonly width: "width";
    readonly height: "height";
    readonly status: "status";
    readonly visibility: "visibility";
    readonly errorMessage: "errorMessage";
    readonly createdById: "createdById";
    readonly readyAt: "readyAt";
    readonly deletedAt: "deletedAt";
    readonly deletedById: "deletedById";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type MediaAssetScalarFieldEnum = (typeof MediaAssetScalarFieldEnum)[keyof typeof MediaAssetScalarFieldEnum];
export declare const QuizScalarFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly passPercent: "passPercent";
    readonly shuffleQuestions: "shuffleQuestions";
    readonly shuffleOptions: "shuffleOptions";
    readonly showCorrectAnswers: "showCorrectAnswers";
    readonly timeLimitSeconds: "timeLimitSeconds";
    readonly maxAttempts: "maxAttempts";
    readonly version: "version";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type QuizScalarFieldEnum = (typeof QuizScalarFieldEnum)[keyof typeof QuizScalarFieldEnum];
export declare const QuizQuestionScalarFieldEnum: {
    readonly id: "id";
    readonly quizId: "quizId";
    readonly questionType: "questionType";
    readonly prompt: "prompt";
    readonly explanation: "explanation";
    readonly mediaAssetId: "mediaAssetId";
    readonly points: "points";
    readonly sortKey: "sortKey";
    readonly deletedAt: "deletedAt";
    readonly deletedById: "deletedById";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type QuizQuestionScalarFieldEnum = (typeof QuizQuestionScalarFieldEnum)[keyof typeof QuizQuestionScalarFieldEnum];
export declare const QuizOptionScalarFieldEnum: {
    readonly id: "id";
    readonly questionId: "questionId";
    readonly label: "label";
    readonly isCorrect: "isCorrect";
    readonly sortKey: "sortKey";
    readonly deletedAt: "deletedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type QuizOptionScalarFieldEnum = (typeof QuizOptionScalarFieldEnum)[keyof typeof QuizOptionScalarFieldEnum];
export declare const QuizAttemptScalarFieldEnum: {
    readonly id: "id";
    readonly quizId: "quizId";
    readonly courseId: "courseId";
    readonly userId: "userId";
    readonly attemptNo: "attemptNo";
    readonly quizVersion: "quizVersion";
    readonly status: "status";
    readonly questionsSnapshot: "questionsSnapshot";
    readonly scorePoints: "scorePoints";
    readonly maxPoints: "maxPoints";
    readonly scorePercent: "scorePercent";
    readonly passed: "passed";
    readonly isTeacherPreview: "isTeacherPreview";
    readonly startedAt: "startedAt";
    readonly submittedAt: "submittedAt";
    readonly inProgressGuard: "inProgressGuard";
};
export type QuizAttemptScalarFieldEnum = (typeof QuizAttemptScalarFieldEnum)[keyof typeof QuizAttemptScalarFieldEnum];
export declare const QuizAttemptAnswerScalarFieldEnum: {
    readonly id: "id";
    readonly attemptId: "attemptId";
    readonly questionId: "questionId";
    readonly selectedOptionIds: "selectedOptionIds";
    readonly isCorrect: "isCorrect";
    readonly pointsAwarded: "pointsAwarded";
    readonly answeredAt: "answeredAt";
};
export type QuizAttemptAnswerScalarFieldEnum = (typeof QuizAttemptAnswerScalarFieldEnum)[keyof typeof QuizAttemptAnswerScalarFieldEnum];
export declare const EnrollmentScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly status: "status";
    readonly source: "source";
    readonly orderId: "orderId";
    readonly grantedById: "grantedById";
    readonly grantReason: "grantReason";
    readonly grantedAt: "grantedAt";
    readonly expiresAt: "expiresAt";
    readonly revokedAt: "revokedAt";
    readonly revokedById: "revokedById";
    readonly revokeReason: "revokeReason";
    readonly lastNodeId: "lastNodeId";
    readonly lastAccessedAt: "lastAccessedAt";
    readonly completedAt: "completedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EnrollmentScalarFieldEnum = (typeof EnrollmentScalarFieldEnum)[keyof typeof EnrollmentScalarFieldEnum];
export declare const LessonProgressScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly nodeId: "nodeId";
    readonly status: "status";
    readonly positionSeconds: "positionSeconds";
    readonly positionPage: "positionPage";
    readonly timeSpentSeconds: "timeSpentSeconds";
    readonly firstViewedAt: "firstViewedAt";
    readonly lastViewedAt: "lastViewedAt";
    readonly completedAt: "completedAt";
};
export type LessonProgressScalarFieldEnum = (typeof LessonProgressScalarFieldEnum)[keyof typeof LessonProgressScalarFieldEnum];
export declare const CouponScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly codeNormalized: "codeNormalized";
    readonly courseId: "courseId";
    readonly discountType: "discountType";
    readonly discountValue: "discountValue";
    readonly maxDiscountAmount: "maxDiscountAmount";
    readonly minOrderAmount: "minOrderAmount";
    readonly maxRedemptions: "maxRedemptions";
    readonly perUserLimit: "perUserLimit";
    readonly activeRedemptions: "activeRedemptions";
    readonly startsAt: "startsAt";
    readonly endsAt: "endsAt";
    readonly isActive: "isActive";
    readonly description: "description";
    readonly createdById: "createdById";
    readonly deletedAt: "deletedAt";
    readonly deletedById: "deletedById";
    readonly aliveGuard: "aliveGuard";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CouponScalarFieldEnum = (typeof CouponScalarFieldEnum)[keyof typeof CouponScalarFieldEnum];
export declare const CouponRedemptionScalarFieldEnum: {
    readonly id: "id";
    readonly couponId: "couponId";
    readonly orderId: "orderId";
    readonly userId: "userId";
    readonly status: "status";
    readonly discountAmount: "discountAmount";
    readonly reservedAt: "reservedAt";
    readonly redeemedAt: "redeemedAt";
    readonly releasedAt: "releasedAt";
};
export type CouponRedemptionScalarFieldEnum = (typeof CouponRedemptionScalarFieldEnum)[keyof typeof CouponRedemptionScalarFieldEnum];
export declare const OrderNumberCounterScalarFieldEnum: {
    readonly year: "year";
    readonly lastValue: "lastValue";
};
export type OrderNumberCounterScalarFieldEnum = (typeof OrderNumberCounterScalarFieldEnum)[keyof typeof OrderNumberCounterScalarFieldEnum];
export declare const OrderScalarFieldEnum: {
    readonly id: "id";
    readonly orderNo: "orderNo";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly status: "status";
    readonly currency: "currency";
    readonly courseTitle: "courseTitle";
    readonly listPrice: "listPrice";
    readonly discountAmount: "discountAmount";
    readonly totalAmount: "totalAmount";
    readonly refundedAmount: "refundedAmount";
    readonly couponId: "couponId";
    readonly couponCode: "couponCode";
    readonly attributionTouchId: "attributionTouchId";
    readonly expiresAt: "expiresAt";
    readonly paidAt: "paidAt";
    readonly cancelledAt: "cancelledAt";
    readonly expiredAt: "expiredAt";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly pendingGuard: "pendingGuard";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly tranId: "tranId";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly status: "status";
    readonly gatewaySessionKey: "gatewaySessionKey";
    readonly valId: "valId";
    readonly bankTranId: "bankTranId";
    readonly validatedAmount: "validatedAmount";
    readonly validatedCurrency: "validatedCurrency";
    readonly storeAmount: "storeAmount";
    readonly cardType: "cardType";
    readonly cardBrand: "cardBrand";
    readonly cardIssuer: "cardIssuer";
    readonly riskLevel: "riskLevel";
    readonly riskTitle: "riskTitle";
    readonly failureReason: "failureReason";
    readonly requiresReview: "requiresReview";
    readonly reviewNote: "reviewNote";
    readonly reviewedById: "reviewedById";
    readonly reviewedAt: "reviewedAt";
    readonly initiatedAt: "initiatedAt";
    readonly validatedAt: "validatedAt";
    readonly failedAt: "failedAt";
    readonly lastCheckedAt: "lastCheckedAt";
    readonly validatedGuard: "validatedGuard";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const RefundScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly paymentId: "paymentId";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly method: "method";
    readonly status: "status";
    readonly reason: "reason";
    readonly revokeAccess: "revokeAccess";
    readonly overrideWindow: "overrideWindow";
    readonly overrideReason: "overrideReason";
    readonly gatewayRefundRef: "gatewayRefundRef";
    readonly externalReference: "externalReference";
    readonly failureReason: "failureReason";
    readonly requestedById: "requestedById";
    readonly processedById: "processedById";
    readonly requestedAt: "requestedAt";
    readonly completedAt: "completedAt";
    readonly updatedAt: "updatedAt";
};
export type RefundScalarFieldEnum = (typeof RefundScalarFieldEnum)[keyof typeof RefundScalarFieldEnum];
export declare const CourseRevenueShareScalarFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly teacherId: "teacherId";
    readonly sharePercent: "sharePercent";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly note: "note";
    readonly setById: "setById";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CourseRevenueShareScalarFieldEnum = (typeof CourseRevenueShareScalarFieldEnum)[keyof typeof CourseRevenueShareScalarFieldEnum];
export declare const TeacherEarningScalarFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly courseId: "courseId";
    readonly orderId: "orderId";
    readonly refundId: "refundId";
    readonly entryType: "entryType";
    readonly baseAmount: "baseAmount";
    readonly sharePercent: "sharePercent";
    readonly amount: "amount";
    readonly note: "note";
    readonly createdById: "createdById";
    readonly saleGuard: "saleGuard";
    readonly createdAt: "createdAt";
};
export type TeacherEarningScalarFieldEnum = (typeof TeacherEarningScalarFieldEnum)[keyof typeof TeacherEarningScalarFieldEnum];
export declare const TeacherPayoutScalarFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly status: "status";
    readonly method: "method";
    readonly reference: "reference";
    readonly periodFrom: "periodFrom";
    readonly periodTo: "periodTo";
    readonly note: "note";
    readonly paidAt: "paidAt";
    readonly recordedById: "recordedById";
    readonly cancelledAt: "cancelledAt";
    readonly cancelledById: "cancelledById";
    readonly cancelReason: "cancelReason";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TeacherPayoutScalarFieldEnum = (typeof TeacherPayoutScalarFieldEnum)[keyof typeof TeacherPayoutScalarFieldEnum];
export declare const TransactionLogScalarFieldEnum: {
    readonly id: "id";
    readonly txnRef: "txnRef";
    readonly txnType: "txnType";
    readonly debitAccount: "debitAccount";
    readonly creditAccount: "creditAccount";
    readonly teacherId: "teacherId";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly orderId: "orderId";
    readonly paymentId: "paymentId";
    readonly refundId: "refundId";
    readonly earningId: "earningId";
    readonly payoutId: "payoutId";
    readonly courseId: "courseId";
    readonly studentId: "studentId";
    readonly memo: "memo";
    readonly actorUserId: "actorUserId";
    readonly requestId: "requestId";
    readonly occurredAt: "occurredAt";
};
export type TransactionLogScalarFieldEnum = (typeof TransactionLogScalarFieldEnum)[keyof typeof TransactionLogScalarFieldEnum];
export declare const AnalyticsEventScalarFieldEnum: {
    readonly id: "id";
    readonly eventUid: "eventUid";
    readonly eventName: "eventName";
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
    readonly sessionId: "sessionId";
    readonly touchId: "touchId";
    readonly courseId: "courseId";
    readonly nodeId: "nodeId";
    readonly pagePath: "pagePath";
    readonly engagedMs: "engagedMs";
    readonly locale: "locale";
    readonly deviceType: "deviceType";
    readonly properties: "properties";
    readonly occurredAt: "occurredAt";
    readonly receivedAt: "receivedAt";
};
export type AnalyticsEventScalarFieldEnum = (typeof AnalyticsEventScalarFieldEnum)[keyof typeof AnalyticsEventScalarFieldEnum];
export declare const SearchLogScalarFieldEnum: {
    readonly id: "id";
    readonly query: "query";
    readonly normalizedQuery: "normalizedQuery";
    readonly locale: "locale";
    readonly resultCount: "resultCount";
    readonly clickedCourseId: "clickedCourseId";
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
    readonly createdAt: "createdAt";
};
export type SearchLogScalarFieldEnum = (typeof SearchLogScalarFieldEnum)[keyof typeof SearchLogScalarFieldEnum];
export declare const AdSpendScalarFieldEnum: {
    readonly id: "id";
    readonly spendDate: "spendDate";
    readonly channel: "channel";
    readonly campaign: "campaign";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly note: "note";
    readonly enteredById: "enteredById";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AdSpendScalarFieldEnum = (typeof AdSpendScalarFieldEnum)[keyof typeof AdSpendScalarFieldEnum];
export declare const AnalyticsDailySourceScalarFieldEnum: {
    readonly day: "day";
    readonly channel: "channel";
    readonly campaign: "campaign";
    readonly visits: "visits";
    readonly uniqueVisitors: "uniqueVisitors";
    readonly signups: "signups";
    readonly checkouts: "checkouts";
    readonly paidOrders: "paidOrders";
    readonly revenue: "revenue";
    readonly refunds: "refunds";
    readonly adSpend: "adSpend";
    readonly computedAt: "computedAt";
};
export type AnalyticsDailySourceScalarFieldEnum = (typeof AnalyticsDailySourceScalarFieldEnum)[keyof typeof AnalyticsDailySourceScalarFieldEnum];
export declare const AnalyticsDailyCourseScalarFieldEnum: {
    readonly day: "day";
    readonly courseId: "courseId";
    readonly pageViews: "pageViews";
    readonly uniqueVisitors: "uniqueVisitors";
    readonly engagedSeconds: "engagedSeconds";
    readonly signups: "signups";
    readonly checkouts: "checkouts";
    readonly paidOrders: "paidOrders";
    readonly failedPayments: "failedPayments";
    readonly abandonedCheckouts: "abandonedCheckouts";
    readonly revenue: "revenue";
    readonly refunds: "refunds";
    readonly newEnrollments: "newEnrollments";
    readonly completions: "completions";
    readonly activeStudents: "activeStudents";
    readonly computedAt: "computedAt";
};
export type AnalyticsDailyCourseScalarFieldEnum = (typeof AnalyticsDailyCourseScalarFieldEnum)[keyof typeof AnalyticsDailyCourseScalarFieldEnum];
export declare const NotificationLogScalarFieldEnum: {
    readonly id: "id";
    readonly channel: "channel";
    readonly template: "template";
    readonly locale: "locale";
    readonly recipient: "recipient";
    readonly userId: "userId";
    readonly dedupeKey: "dedupeKey";
    readonly provider: "provider";
    readonly providerMessageId: "providerMessageId";
    readonly status: "status";
    readonly attempts: "attempts";
    readonly lastError: "lastError";
    readonly payload: "payload";
    readonly queuedAt: "queuedAt";
    readonly sentAt: "sentAt";
    readonly updatedAt: "updatedAt";
};
export type NotificationLogScalarFieldEnum = (typeof NotificationLogScalarFieldEnum)[keyof typeof NotificationLogScalarFieldEnum];
export declare const NotificationSuppressionScalarFieldEnum: {
    readonly id: "id";
    readonly channel: "channel";
    readonly addressNormalized: "addressNormalized";
    readonly reason: "reason";
    readonly createdAt: "createdAt";
};
export type NotificationSuppressionScalarFieldEnum = (typeof NotificationSuppressionScalarFieldEnum)[keyof typeof NotificationSuppressionScalarFieldEnum];
export declare const OutboxEventScalarFieldEnum: {
    readonly id: "id";
    readonly aggregateType: "aggregateType";
    readonly aggregateId: "aggregateId";
    readonly eventType: "eventType";
    readonly payload: "payload";
    readonly dedupeKey: "dedupeKey";
    readonly status: "status";
    readonly attempts: "attempts";
    readonly lastError: "lastError";
    readonly availableAt: "availableAt";
    readonly publishedAt: "publishedAt";
    readonly createdAt: "createdAt";
};
export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: "id";
    readonly occurredAt: "occurredAt";
    readonly tableName: "tableName";
    readonly rowId: "rowId";
    readonly operation: "operation";
    readonly appAction: "appAction";
    readonly courseId: "courseId";
    readonly targetUserId: "targetUserId";
    readonly changedColumns: "changedColumns";
    readonly oldValues: "oldValues";
    readonly newValues: "newValues";
    readonly actorType: "actorType";
    readonly actorUserId: "actorUserId";
    readonly actorRole: "actorRole";
    readonly requestId: "requestId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly reason: "reason";
    readonly source: "source";
    readonly dbUser: "dbUser";
    readonly connectionId: "connectionId";
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const AuthEventScalarFieldEnum: {
    readonly id: "id";
    readonly eventType: "eventType";
    readonly userId: "userId";
    readonly emailAttempted: "emailAttempted";
    readonly success: "success";
    readonly failureReason: "failureReason";
    readonly sessionId: "sessionId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly createdAt: "createdAt";
};
export type AuthEventScalarFieldEnum = (typeof AuthEventScalarFieldEnum)[keyof typeof AuthEventScalarFieldEnum];
export declare const PaymentGatewayEventScalarFieldEnum: {
    readonly id: "id";
    readonly eventType: "eventType";
    readonly paymentId: "paymentId";
    readonly tranId: "tranId";
    readonly valId: "valId";
    readonly gatewayStatus: "gatewayStatus";
    readonly amount: "amount";
    readonly signatureValid: "signatureValid";
    readonly dedupeKey: "dedupeKey";
    readonly payload: "payload";
    readonly httpStatus: "httpStatus";
    readonly ip: "ip";
    readonly processingOutcome: "processingOutcome";
    readonly processingError: "processingError";
    readonly receivedAt: "receivedAt";
    readonly processedAt: "processedAt";
};
export type PaymentGatewayEventScalarFieldEnum = (typeof PaymentGatewayEventScalarFieldEnum)[keyof typeof PaymentGatewayEventScalarFieldEnum];
export declare const MediaAccessLogScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly mediaAssetId: "mediaAssetId";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly granted: "granted";
    readonly denyReason: "denyReason";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly urlExpiresAt: "urlExpiresAt";
    readonly createdAt: "createdAt";
};
export type MediaAccessLogScalarFieldEnum = (typeof MediaAccessLogScalarFieldEnum)[keyof typeof MediaAccessLogScalarFieldEnum];
export declare const CourseReviewScalarFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly userId: "userId";
    readonly rating: "rating";
    readonly body: "body";
    readonly status: "status";
    readonly hiddenReason: "hiddenReason";
    readonly hiddenById: "hiddenById";
    readonly lockVersion: "lockVersion";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CourseReviewScalarFieldEnum = (typeof CourseReviewScalarFieldEnum)[keyof typeof CourseReviewScalarFieldEnum];
export declare const NodeRestoreRequestScalarFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly requestedById: "requestedById";
    readonly reason: "reason";
    readonly status: "status";
    readonly resolvedById: "resolvedById";
    readonly resolvedAt: "resolvedAt";
    readonly resolutionNote: "resolutionNote";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type NodeRestoreRequestScalarFieldEnum = (typeof NodeRestoreRequestScalarFieldEnum)[keyof typeof NodeRestoreRequestScalarFieldEnum];
export declare const ContactMessageScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly message: "message";
    readonly locale: "locale";
    readonly userId: "userId";
    readonly status: "status";
    readonly handledById: "handledById";
    readonly handledAt: "handledAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ContactMessageScalarFieldEnum = (typeof ContactMessageScalarFieldEnum)[keyof typeof ContactMessageScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: runtime.JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const UserOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly emailNormalized: "emailNormalized";
    readonly passwordHash: "passwordHash";
    readonly fullName: "fullName";
    readonly phone: "phone";
    readonly verifiedPhone: "verifiedPhone";
    readonly statusReason: "statusReason";
    readonly bio: "bio";
    readonly headline: "headline";
    readonly avatarMediaId: "avatarMediaId";
    readonly createdById: "createdById";
};
export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum];
export declare const AuthSessionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly familyId: "familyId";
    readonly tokenHash: "tokenHash";
    readonly rotatedFromId: "rotatedFromId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
};
export type AuthSessionOrderByRelevanceFieldEnum = (typeof AuthSessionOrderByRelevanceFieldEnum)[keyof typeof AuthSessionOrderByRelevanceFieldEnum];
export declare const VerificationTokenOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly target: "target";
    readonly tokenHash: "tokenHash";
};
export type VerificationTokenOrderByRelevanceFieldEnum = (typeof VerificationTokenOrderByRelevanceFieldEnum)[keyof typeof VerificationTokenOrderByRelevanceFieldEnum];
export declare const AttributionTouchOrderByRelevanceFieldEnum: {
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
    readonly utmSource: "utmSource";
    readonly utmMedium: "utmMedium";
    readonly utmCampaign: "utmCampaign";
    readonly utmContent: "utmContent";
    readonly utmTerm: "utmTerm";
    readonly fbclid: "fbclid";
    readonly gclid: "gclid";
    readonly ttclid: "ttclid";
    readonly referrer: "referrer";
    readonly landingPath: "landingPath";
    readonly ipHash: "ipHash";
    readonly userAgent: "userAgent";
};
export type AttributionTouchOrderByRelevanceFieldEnum = (typeof AttributionTouchOrderByRelevanceFieldEnum)[keyof typeof AttributionTouchOrderByRelevanceFieldEnum];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const PlatformSettingOrderByRelevanceFieldEnum: {
    readonly key: "key";
    readonly description: "description";
    readonly updatedById: "updatedById";
};
export type PlatformSettingOrderByRelevanceFieldEnum = (typeof PlatformSettingOrderByRelevanceFieldEnum)[keyof typeof PlatformSettingOrderByRelevanceFieldEnum];
export declare const CourseOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly title: "title";
    readonly subtitle: "subtitle";
    readonly thumbnailMediaId: "thumbnailMediaId";
    readonly currency: "currency";
    readonly courseAdminId: "courseAdminId";
    readonly createdById: "createdById";
    readonly deletedById: "deletedById";
    readonly deleteReason: "deleteReason";
};
export type CourseOrderByRelevanceFieldEnum = (typeof CourseOrderByRelevanceFieldEnum)[keyof typeof CourseOrderByRelevanceFieldEnum];
export declare const CourseSlugRedirectOrderByRelevanceFieldEnum: {
    readonly oldSlug: "oldSlug";
    readonly courseId: "courseId";
};
export type CourseSlugRedirectOrderByRelevanceFieldEnum = (typeof CourseSlugRedirectOrderByRelevanceFieldEnum)[keyof typeof CourseSlugRedirectOrderByRelevanceFieldEnum];
export declare const CourseTeacherOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly userId: "userId";
    readonly addedById: "addedById";
    readonly removedById: "removedById";
};
export type CourseTeacherOrderByRelevanceFieldEnum = (typeof CourseTeacherOrderByRelevanceFieldEnum)[keyof typeof CourseTeacherOrderByRelevanceFieldEnum];
export declare const ContentNodeOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly parentId: "parentId";
    readonly siblingScope: "siblingScope";
    readonly sortKey: "sortKey";
    readonly title: "title";
    readonly createdById: "createdById";
    readonly updatedById: "updatedById";
    readonly deletedById: "deletedById";
    readonly deleteBatchId: "deleteBatchId";
};
export type ContentNodeOrderByRelevanceFieldEnum = (typeof ContentNodeOrderByRelevanceFieldEnum)[keyof typeof ContentNodeOrderByRelevanceFieldEnum];
export declare const ContentRevisionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly title: "title";
    readonly mediaAssetId: "mediaAssetId";
    readonly createdById: "createdById";
    readonly updatedById: "updatedById";
    readonly publishedById: "publishedById";
};
export type ContentRevisionOrderByRelevanceFieldEnum = (typeof ContentRevisionOrderByRelevanceFieldEnum)[keyof typeof ContentRevisionOrderByRelevanceFieldEnum];
export declare const ContentRevisionAttachmentOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly revisionId: "revisionId";
    readonly mediaAssetId: "mediaAssetId";
    readonly label: "label";
};
export type ContentRevisionAttachmentOrderByRelevanceFieldEnum = (typeof ContentRevisionAttachmentOrderByRelevanceFieldEnum)[keyof typeof ContentRevisionAttachmentOrderByRelevanceFieldEnum];
export declare const MediaAssetOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly storageKey: "storageKey";
    readonly bucket: "bucket";
    readonly originalFilename: "originalFilename";
    readonly mimeType: "mimeType";
    readonly checksumSha256: "checksumSha256";
    readonly errorMessage: "errorMessage";
    readonly createdById: "createdById";
    readonly deletedById: "deletedById";
};
export type MediaAssetOrderByRelevanceFieldEnum = (typeof MediaAssetOrderByRelevanceFieldEnum)[keyof typeof MediaAssetOrderByRelevanceFieldEnum];
export declare const QuizOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
};
export type QuizOrderByRelevanceFieldEnum = (typeof QuizOrderByRelevanceFieldEnum)[keyof typeof QuizOrderByRelevanceFieldEnum];
export declare const QuizQuestionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly quizId: "quizId";
    readonly mediaAssetId: "mediaAssetId";
    readonly sortKey: "sortKey";
    readonly deletedById: "deletedById";
};
export type QuizQuestionOrderByRelevanceFieldEnum = (typeof QuizQuestionOrderByRelevanceFieldEnum)[keyof typeof QuizQuestionOrderByRelevanceFieldEnum];
export declare const QuizOptionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly questionId: "questionId";
    readonly label: "label";
    readonly sortKey: "sortKey";
};
export type QuizOptionOrderByRelevanceFieldEnum = (typeof QuizOptionOrderByRelevanceFieldEnum)[keyof typeof QuizOptionOrderByRelevanceFieldEnum];
export declare const QuizAttemptOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly quizId: "quizId";
    readonly courseId: "courseId";
    readonly userId: "userId";
};
export type QuizAttemptOrderByRelevanceFieldEnum = (typeof QuizAttemptOrderByRelevanceFieldEnum)[keyof typeof QuizAttemptOrderByRelevanceFieldEnum];
export declare const QuizAttemptAnswerOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly attemptId: "attemptId";
    readonly questionId: "questionId";
};
export type QuizAttemptAnswerOrderByRelevanceFieldEnum = (typeof QuizAttemptAnswerOrderByRelevanceFieldEnum)[keyof typeof QuizAttemptAnswerOrderByRelevanceFieldEnum];
export declare const EnrollmentOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly orderId: "orderId";
    readonly grantedById: "grantedById";
    readonly grantReason: "grantReason";
    readonly revokedById: "revokedById";
    readonly revokeReason: "revokeReason";
    readonly lastNodeId: "lastNodeId";
};
export type EnrollmentOrderByRelevanceFieldEnum = (typeof EnrollmentOrderByRelevanceFieldEnum)[keyof typeof EnrollmentOrderByRelevanceFieldEnum];
export declare const LessonProgressOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly nodeId: "nodeId";
};
export type LessonProgressOrderByRelevanceFieldEnum = (typeof LessonProgressOrderByRelevanceFieldEnum)[keyof typeof LessonProgressOrderByRelevanceFieldEnum];
export declare const CouponOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly codeNormalized: "codeNormalized";
    readonly courseId: "courseId";
    readonly description: "description";
    readonly createdById: "createdById";
    readonly deletedById: "deletedById";
};
export type CouponOrderByRelevanceFieldEnum = (typeof CouponOrderByRelevanceFieldEnum)[keyof typeof CouponOrderByRelevanceFieldEnum];
export declare const CouponRedemptionOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly couponId: "couponId";
    readonly orderId: "orderId";
    readonly userId: "userId";
};
export type CouponRedemptionOrderByRelevanceFieldEnum = (typeof CouponRedemptionOrderByRelevanceFieldEnum)[keyof typeof CouponRedemptionOrderByRelevanceFieldEnum];
export declare const OrderOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderNo: "orderNo";
    readonly userId: "userId";
    readonly courseId: "courseId";
    readonly currency: "currency";
    readonly courseTitle: "courseTitle";
    readonly couponId: "couponId";
    readonly couponCode: "couponCode";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
};
export type OrderOrderByRelevanceFieldEnum = (typeof OrderOrderByRelevanceFieldEnum)[keyof typeof OrderOrderByRelevanceFieldEnum];
export declare const PaymentOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly tranId: "tranId";
    readonly currency: "currency";
    readonly gatewaySessionKey: "gatewaySessionKey";
    readonly valId: "valId";
    readonly bankTranId: "bankTranId";
    readonly validatedCurrency: "validatedCurrency";
    readonly cardType: "cardType";
    readonly cardBrand: "cardBrand";
    readonly cardIssuer: "cardIssuer";
    readonly riskTitle: "riskTitle";
    readonly failureReason: "failureReason";
    readonly reviewNote: "reviewNote";
    readonly reviewedById: "reviewedById";
};
export type PaymentOrderByRelevanceFieldEnum = (typeof PaymentOrderByRelevanceFieldEnum)[keyof typeof PaymentOrderByRelevanceFieldEnum];
export declare const RefundOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly paymentId: "paymentId";
    readonly currency: "currency";
    readonly reason: "reason";
    readonly overrideReason: "overrideReason";
    readonly gatewayRefundRef: "gatewayRefundRef";
    readonly externalReference: "externalReference";
    readonly failureReason: "failureReason";
    readonly requestedById: "requestedById";
    readonly processedById: "processedById";
};
export type RefundOrderByRelevanceFieldEnum = (typeof RefundOrderByRelevanceFieldEnum)[keyof typeof RefundOrderByRelevanceFieldEnum];
export declare const CourseRevenueShareOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly teacherId: "teacherId";
    readonly note: "note";
    readonly setById: "setById";
};
export type CourseRevenueShareOrderByRelevanceFieldEnum = (typeof CourseRevenueShareOrderByRelevanceFieldEnum)[keyof typeof CourseRevenueShareOrderByRelevanceFieldEnum];
export declare const TeacherEarningOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly courseId: "courseId";
    readonly orderId: "orderId";
    readonly refundId: "refundId";
    readonly note: "note";
    readonly createdById: "createdById";
};
export type TeacherEarningOrderByRelevanceFieldEnum = (typeof TeacherEarningOrderByRelevanceFieldEnum)[keyof typeof TeacherEarningOrderByRelevanceFieldEnum];
export declare const TeacherPayoutOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly currency: "currency";
    readonly reference: "reference";
    readonly note: "note";
    readonly recordedById: "recordedById";
    readonly cancelledById: "cancelledById";
    readonly cancelReason: "cancelReason";
};
export type TeacherPayoutOrderByRelevanceFieldEnum = (typeof TeacherPayoutOrderByRelevanceFieldEnum)[keyof typeof TeacherPayoutOrderByRelevanceFieldEnum];
export declare const TransactionLogOrderByRelevanceFieldEnum: {
    readonly txnRef: "txnRef";
    readonly teacherId: "teacherId";
    readonly currency: "currency";
    readonly orderId: "orderId";
    readonly paymentId: "paymentId";
    readonly refundId: "refundId";
    readonly earningId: "earningId";
    readonly payoutId: "payoutId";
    readonly courseId: "courseId";
    readonly studentId: "studentId";
    readonly memo: "memo";
    readonly actorUserId: "actorUserId";
    readonly requestId: "requestId";
};
export type TransactionLogOrderByRelevanceFieldEnum = (typeof TransactionLogOrderByRelevanceFieldEnum)[keyof typeof TransactionLogOrderByRelevanceFieldEnum];
export declare const AnalyticsEventOrderByRelevanceFieldEnum: {
    readonly eventUid: "eventUid";
    readonly eventName: "eventName";
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
    readonly sessionId: "sessionId";
    readonly courseId: "courseId";
    readonly nodeId: "nodeId";
    readonly pagePath: "pagePath";
    readonly deviceType: "deviceType";
};
export type AnalyticsEventOrderByRelevanceFieldEnum = (typeof AnalyticsEventOrderByRelevanceFieldEnum)[keyof typeof AnalyticsEventOrderByRelevanceFieldEnum];
export declare const SearchLogOrderByRelevanceFieldEnum: {
    readonly query: "query";
    readonly normalizedQuery: "normalizedQuery";
    readonly clickedCourseId: "clickedCourseId";
    readonly anonymousId: "anonymousId";
    readonly userId: "userId";
};
export type SearchLogOrderByRelevanceFieldEnum = (typeof SearchLogOrderByRelevanceFieldEnum)[keyof typeof SearchLogOrderByRelevanceFieldEnum];
export declare const AdSpendOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly campaign: "campaign";
    readonly currency: "currency";
    readonly note: "note";
    readonly enteredById: "enteredById";
};
export type AdSpendOrderByRelevanceFieldEnum = (typeof AdSpendOrderByRelevanceFieldEnum)[keyof typeof AdSpendOrderByRelevanceFieldEnum];
export declare const AnalyticsDailySourceOrderByRelevanceFieldEnum: {
    readonly campaign: "campaign";
};
export type AnalyticsDailySourceOrderByRelevanceFieldEnum = (typeof AnalyticsDailySourceOrderByRelevanceFieldEnum)[keyof typeof AnalyticsDailySourceOrderByRelevanceFieldEnum];
export declare const AnalyticsDailyCourseOrderByRelevanceFieldEnum: {
    readonly courseId: "courseId";
};
export type AnalyticsDailyCourseOrderByRelevanceFieldEnum = (typeof AnalyticsDailyCourseOrderByRelevanceFieldEnum)[keyof typeof AnalyticsDailyCourseOrderByRelevanceFieldEnum];
export declare const NotificationLogOrderByRelevanceFieldEnum: {
    readonly template: "template";
    readonly recipient: "recipient";
    readonly userId: "userId";
    readonly dedupeKey: "dedupeKey";
    readonly provider: "provider";
    readonly providerMessageId: "providerMessageId";
    readonly lastError: "lastError";
};
export type NotificationLogOrderByRelevanceFieldEnum = (typeof NotificationLogOrderByRelevanceFieldEnum)[keyof typeof NotificationLogOrderByRelevanceFieldEnum];
export declare const NotificationSuppressionOrderByRelevanceFieldEnum: {
    readonly addressNormalized: "addressNormalized";
    readonly reason: "reason";
};
export type NotificationSuppressionOrderByRelevanceFieldEnum = (typeof NotificationSuppressionOrderByRelevanceFieldEnum)[keyof typeof NotificationSuppressionOrderByRelevanceFieldEnum];
export declare const OutboxEventOrderByRelevanceFieldEnum: {
    readonly aggregateType: "aggregateType";
    readonly aggregateId: "aggregateId";
    readonly eventType: "eventType";
    readonly dedupeKey: "dedupeKey";
    readonly lastError: "lastError";
};
export type OutboxEventOrderByRelevanceFieldEnum = (typeof OutboxEventOrderByRelevanceFieldEnum)[keyof typeof OutboxEventOrderByRelevanceFieldEnum];
export declare const AuditLogOrderByRelevanceFieldEnum: {
    readonly tableName: "tableName";
    readonly rowId: "rowId";
    readonly appAction: "appAction";
    readonly courseId: "courseId";
    readonly targetUserId: "targetUserId";
    readonly actorUserId: "actorUserId";
    readonly actorRole: "actorRole";
    readonly requestId: "requestId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
    readonly reason: "reason";
    readonly source: "source";
    readonly dbUser: "dbUser";
};
export type AuditLogOrderByRelevanceFieldEnum = (typeof AuditLogOrderByRelevanceFieldEnum)[keyof typeof AuditLogOrderByRelevanceFieldEnum];
export declare const AuthEventOrderByRelevanceFieldEnum: {
    readonly userId: "userId";
    readonly emailAttempted: "emailAttempted";
    readonly failureReason: "failureReason";
    readonly sessionId: "sessionId";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
};
export type AuthEventOrderByRelevanceFieldEnum = (typeof AuthEventOrderByRelevanceFieldEnum)[keyof typeof AuthEventOrderByRelevanceFieldEnum];
export declare const PaymentGatewayEventOrderByRelevanceFieldEnum: {
    readonly paymentId: "paymentId";
    readonly tranId: "tranId";
    readonly valId: "valId";
    readonly gatewayStatus: "gatewayStatus";
    readonly dedupeKey: "dedupeKey";
    readonly ip: "ip";
    readonly processingError: "processingError";
};
export type PaymentGatewayEventOrderByRelevanceFieldEnum = (typeof PaymentGatewayEventOrderByRelevanceFieldEnum)[keyof typeof PaymentGatewayEventOrderByRelevanceFieldEnum];
export declare const MediaAccessLogOrderByRelevanceFieldEnum: {
    readonly userId: "userId";
    readonly mediaAssetId: "mediaAssetId";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly denyReason: "denyReason";
    readonly ip: "ip";
    readonly userAgent: "userAgent";
};
export type MediaAccessLogOrderByRelevanceFieldEnum = (typeof MediaAccessLogOrderByRelevanceFieldEnum)[keyof typeof MediaAccessLogOrderByRelevanceFieldEnum];
export declare const CourseReviewOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly courseId: "courseId";
    readonly userId: "userId";
    readonly body: "body";
    readonly hiddenReason: "hiddenReason";
    readonly hiddenById: "hiddenById";
};
export type CourseReviewOrderByRelevanceFieldEnum = (typeof CourseReviewOrderByRelevanceFieldEnum)[keyof typeof CourseReviewOrderByRelevanceFieldEnum];
export declare const NodeRestoreRequestOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly nodeId: "nodeId";
    readonly courseId: "courseId";
    readonly requestedById: "requestedById";
    readonly reason: "reason";
    readonly resolvedById: "resolvedById";
    readonly resolutionNote: "resolutionNote";
};
export type NodeRestoreRequestOrderByRelevanceFieldEnum = (typeof NodeRestoreRequestOrderByRelevanceFieldEnum)[keyof typeof NodeRestoreRequestOrderByRelevanceFieldEnum];
export declare const ContactMessageOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly message: "message";
    readonly userId: "userId";
    readonly handledById: "handledById";
};
export type ContactMessageOrderByRelevanceFieldEnum = (typeof ContactMessageOrderByRelevanceFieldEnum)[keyof typeof ContactMessageOrderByRelevanceFieldEnum];
/**
 * Field references
 */
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'Boolean'
 */
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
/**
 * Reference to a field of type 'UserRole'
 */
export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>;
/**
 * Reference to a field of type 'UserStatus'
 */
export type EnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus'>;
/**
 * Reference to a field of type 'Locale'
 */
export type EnumLocaleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Locale'>;
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'BigInt'
 */
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
/**
 * Reference to a field of type 'SessionRevokeReason'
 */
export type EnumSessionRevokeReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionRevokeReason'>;
/**
 * Reference to a field of type 'TokenPurpose'
 */
export type EnumTokenPurposeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TokenPurpose'>;
/**
 * Reference to a field of type 'MessageChannel'
 */
export type EnumMessageChannelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageChannel'>;
/**
 * Reference to a field of type 'MarketingChannel'
 */
export type EnumMarketingChannelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MarketingChannel'>;
/**
 * Reference to a field of type 'Json'
 */
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
/**
 * Reference to a field of type 'QueryMode'
 */
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
/**
 * Reference to a field of type 'Decimal'
 */
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
/**
 * Reference to a field of type 'CourseStatus'
 */
export type EnumCourseStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CourseStatus'>;
/**
 * Reference to a field of type 'CourseTeacherStatus'
 */
export type EnumCourseTeacherStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CourseTeacherStatus'>;
/**
 * Reference to a field of type 'NodeType'
 */
export type EnumNodeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NodeType'>;
/**
 * Reference to a field of type 'NodeStatus'
 */
export type EnumNodeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NodeStatus'>;
/**
 * Reference to a field of type 'RevisionStatus'
 */
export type EnumRevisionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RevisionStatus'>;
/**
 * Reference to a field of type 'ContentKind'
 */
export type EnumContentKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContentKind'>;
/**
 * Reference to a field of type 'MediaKind'
 */
export type EnumMediaKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MediaKind'>;
/**
 * Reference to a field of type 'MediaProvider'
 */
export type EnumMediaProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MediaProvider'>;
/**
 * Reference to a field of type 'MediaStatus'
 */
export type EnumMediaStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MediaStatus'>;
/**
 * Reference to a field of type 'MediaVisibility'
 */
export type EnumMediaVisibilityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MediaVisibility'>;
/**
 * Reference to a field of type 'QuestionType'
 */
export type EnumQuestionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QuestionType'>;
/**
 * Reference to a field of type 'AttemptStatus'
 */
export type EnumAttemptStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttemptStatus'>;
/**
 * Reference to a field of type 'EnrollmentStatus'
 */
export type EnumEnrollmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EnrollmentStatus'>;
/**
 * Reference to a field of type 'EnrollmentSource'
 */
export type EnumEnrollmentSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EnrollmentSource'>;
/**
 * Reference to a field of type 'ProgressStatus'
 */
export type EnumProgressStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProgressStatus'>;
/**
 * Reference to a field of type 'DiscountType'
 */
export type EnumDiscountTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscountType'>;
/**
 * Reference to a field of type 'RedemptionStatus'
 */
export type EnumRedemptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RedemptionStatus'>;
/**
 * Reference to a field of type 'OrderStatus'
 */
export type EnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus'>;
/**
 * Reference to a field of type 'PaymentStatus'
 */
export type EnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus'>;
/**
 * Reference to a field of type 'RefundMethod'
 */
export type EnumRefundMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RefundMethod'>;
/**
 * Reference to a field of type 'RefundStatus'
 */
export type EnumRefundStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RefundStatus'>;
/**
 * Reference to a field of type 'EarningType'
 */
export type EnumEarningTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EarningType'>;
/**
 * Reference to a field of type 'PayoutStatus'
 */
export type EnumPayoutStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayoutStatus'>;
/**
 * Reference to a field of type 'PayoutMethod'
 */
export type EnumPayoutMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayoutMethod'>;
/**
 * Reference to a field of type 'TxnType'
 */
export type EnumTxnTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TxnType'>;
/**
 * Reference to a field of type 'LedgerAccount'
 */
export type EnumLedgerAccountFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LedgerAccount'>;
/**
 * Reference to a field of type 'NotificationStatus'
 */
export type EnumNotificationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NotificationStatus'>;
/**
 * Reference to a field of type 'OutboxStatus'
 */
export type EnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus'>;
/**
 * Reference to a field of type 'AuditOperation'
 */
export type EnumAuditOperationFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuditOperation'>;
/**
 * Reference to a field of type 'ActorType'
 */
export type EnumActorTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ActorType'>;
/**
 * Reference to a field of type 'AuthEventType'
 */
export type EnumAuthEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthEventType'>;
/**
 * Reference to a field of type 'GatewayEventType'
 */
export type EnumGatewayEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayEventType'>;
/**
 * Reference to a field of type 'GatewayProcessOutcome'
 */
export type EnumGatewayProcessOutcomeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayProcessOutcome'>;
/**
 * Reference to a field of type 'ReviewStatus'
 */
export type EnumReviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReviewStatus'>;
/**
 * Reference to a field of type 'RestoreRequestStatus'
 */
export type EnumRestoreRequestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RestoreRequestStatus'>;
/**
 * Reference to a field of type 'ContactStatus'
 */
export type EnumContactStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContactStatus'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
/**
 * Options common to all variants of `PrismaClientOptions`, regardless of whether you connect to your database through a driver adapter or through Prisma Accelerate.
 */
export interface PrismaClientBaseOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[];
    /**
     * Optional maximum size for the query plan cache. If not provided, a default size will be used.
     * A value of `0` can be used to disable the cache entirely. A higher cache size can improve
     * performance for applications that execute a large number of unique queries, while a smaller
     * cache size can reduce memory usage.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   queryPlanCacheMaxSize: 100,
     * })
     * ```
     */
    queryPlanCacheMaxSize?: number;
}
/**
 * `PrismaClient` options for connecting to your database through Prisma Accelerate instead of a driver adapter.
 *
 * Learn more: https://pris.ly/d/accelerate
 */
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     *
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl: string;
    adapter?: never;
}
/**
 * `PrismaClient` options for connecting to your database through a driver adapter. This is the common case in Prisma 7.
 *
 * Learn more: https://pris.ly/d/driver-adapters
 */
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     *
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     *
     * Learn more: https://pris.ly/d/driver-adapters
     *
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     *
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
/**
 * Options passed to the `PrismaClient` constructor.
 *
 * A driver adapter (or, alternatively, a Prisma Accelerate URL) is **required**. See {@link PrismaClientOptionsWithAdapter} and {@link PrismaClientOptionsWithAccelerateUrl} for the two variants. All other properties live in {@link PrismaClientBaseOptions} and are optional.
 *
 * Learn more about driver adapters: https://pris.ly/d/driver-adapters
 */
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    user?: Prisma.UserOmit;
    authSession?: Prisma.AuthSessionOmit;
    verificationToken?: Prisma.VerificationTokenOmit;
    attributionTouch?: Prisma.AttributionTouchOmit;
    platformSetting?: Prisma.PlatformSettingOmit;
    course?: Prisma.CourseOmit;
    courseSlugRedirect?: Prisma.CourseSlugRedirectOmit;
    courseTeacher?: Prisma.CourseTeacherOmit;
    contentNode?: Prisma.ContentNodeOmit;
    contentRevision?: Prisma.ContentRevisionOmit;
    contentRevisionAttachment?: Prisma.ContentRevisionAttachmentOmit;
    mediaAsset?: Prisma.MediaAssetOmit;
    quiz?: Prisma.QuizOmit;
    quizQuestion?: Prisma.QuizQuestionOmit;
    quizOption?: Prisma.QuizOptionOmit;
    quizAttempt?: Prisma.QuizAttemptOmit;
    quizAttemptAnswer?: Prisma.QuizAttemptAnswerOmit;
    enrollment?: Prisma.EnrollmentOmit;
    lessonProgress?: Prisma.LessonProgressOmit;
    coupon?: Prisma.CouponOmit;
    couponRedemption?: Prisma.CouponRedemptionOmit;
    orderNumberCounter?: Prisma.OrderNumberCounterOmit;
    order?: Prisma.OrderOmit;
    payment?: Prisma.PaymentOmit;
    refund?: Prisma.RefundOmit;
    courseRevenueShare?: Prisma.CourseRevenueShareOmit;
    teacherEarning?: Prisma.TeacherEarningOmit;
    teacherPayout?: Prisma.TeacherPayoutOmit;
    transactionLog?: Prisma.TransactionLogOmit;
    analyticsEvent?: Prisma.AnalyticsEventOmit;
    searchLog?: Prisma.SearchLogOmit;
    adSpend?: Prisma.AdSpendOmit;
    analyticsDailySource?: Prisma.AnalyticsDailySourceOmit;
    analyticsDailyCourse?: Prisma.AnalyticsDailyCourseOmit;
    notificationLog?: Prisma.NotificationLogOmit;
    notificationSuppression?: Prisma.NotificationSuppressionOmit;
    outboxEvent?: Prisma.OutboxEventOmit;
    auditLog?: Prisma.AuditLogOmit;
    authEvent?: Prisma.AuthEventOmit;
    paymentGatewayEvent?: Prisma.PaymentGatewayEventOmit;
    mediaAccessLog?: Prisma.MediaAccessLogOmit;
    courseReview?: Prisma.CourseReviewOmit;
    nodeRestoreRequest?: Prisma.NodeRestoreRequestOmit;
    contactMessage?: Prisma.ContactMessageOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
