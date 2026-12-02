import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model User
 * One table for every role. Never hard-deleted (trigger). To erase personal
 * data set status = DEACTIVATED and overwrite email / phone / names.
 */
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserAvgAggregateOutputType = {
    failedLoginCount: number | null;
    firstTouchId: number | null;
    signupTouchId: number | null;
    lockVersion: number | null;
};
export type UserSumAggregateOutputType = {
    failedLoginCount: number | null;
    firstTouchId: bigint | null;
    signupTouchId: bigint | null;
    lockVersion: number | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    email: string | null;
    emailNormalized: string | null;
    emailVerifiedAt: Date | null;
    passwordHash: string | null;
    passwordChangedAt: Date | null;
    mustChangePassword: boolean | null;
    tempPasswordExpiresAt: Date | null;
    fullName: string | null;
    phone: string | null;
    phoneVerifiedAt: Date | null;
    verifiedPhone: string | null;
    role: $Enums.UserRole | null;
    status: $Enums.UserStatus | null;
    statusReason: string | null;
    preferredLocale: $Enums.Locale | null;
    bio: string | null;
    headline: string | null;
    avatarMediaId: string | null;
    failedLoginCount: number | null;
    lockedUntil: Date | null;
    lastLoginAt: Date | null;
    firstTouchId: bigint | null;
    signupTouchId: bigint | null;
    createdById: string | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    email: string | null;
    emailNormalized: string | null;
    emailVerifiedAt: Date | null;
    passwordHash: string | null;
    passwordChangedAt: Date | null;
    mustChangePassword: boolean | null;
    tempPasswordExpiresAt: Date | null;
    fullName: string | null;
    phone: string | null;
    phoneVerifiedAt: Date | null;
    verifiedPhone: string | null;
    role: $Enums.UserRole | null;
    status: $Enums.UserStatus | null;
    statusReason: string | null;
    preferredLocale: $Enums.Locale | null;
    bio: string | null;
    headline: string | null;
    avatarMediaId: string | null;
    failedLoginCount: number | null;
    lockedUntil: Date | null;
    lastLoginAt: Date | null;
    firstTouchId: bigint | null;
    signupTouchId: bigint | null;
    createdById: string | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    email: number;
    emailNormalized: number;
    emailVerifiedAt: number;
    passwordHash: number;
    passwordChangedAt: number;
    mustChangePassword: number;
    tempPasswordExpiresAt: number;
    fullName: number;
    phone: number;
    phoneVerifiedAt: number;
    verifiedPhone: number;
    role: number;
    status: number;
    statusReason: number;
    preferredLocale: number;
    bio: number;
    headline: number;
    avatarMediaId: number;
    failedLoginCount: number;
    lockedUntil: number;
    lastLoginAt: number;
    firstTouchId: number;
    signupTouchId: number;
    createdById: number;
    lockVersion: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserAvgAggregateInputType = {
    failedLoginCount?: true;
    firstTouchId?: true;
    signupTouchId?: true;
    lockVersion?: true;
};
export type UserSumAggregateInputType = {
    failedLoginCount?: true;
    firstTouchId?: true;
    signupTouchId?: true;
    lockVersion?: true;
};
export type UserMinAggregateInputType = {
    id?: true;
    email?: true;
    emailNormalized?: true;
    emailVerifiedAt?: true;
    passwordHash?: true;
    passwordChangedAt?: true;
    mustChangePassword?: true;
    tempPasswordExpiresAt?: true;
    fullName?: true;
    phone?: true;
    phoneVerifiedAt?: true;
    verifiedPhone?: true;
    role?: true;
    status?: true;
    statusReason?: true;
    preferredLocale?: true;
    bio?: true;
    headline?: true;
    avatarMediaId?: true;
    failedLoginCount?: true;
    lockedUntil?: true;
    lastLoginAt?: true;
    firstTouchId?: true;
    signupTouchId?: true;
    createdById?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    email?: true;
    emailNormalized?: true;
    emailVerifiedAt?: true;
    passwordHash?: true;
    passwordChangedAt?: true;
    mustChangePassword?: true;
    tempPasswordExpiresAt?: true;
    fullName?: true;
    phone?: true;
    phoneVerifiedAt?: true;
    verifiedPhone?: true;
    role?: true;
    status?: true;
    statusReason?: true;
    preferredLocale?: true;
    bio?: true;
    headline?: true;
    avatarMediaId?: true;
    failedLoginCount?: true;
    lockedUntil?: true;
    lastLoginAt?: true;
    firstTouchId?: true;
    signupTouchId?: true;
    createdById?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    email?: true;
    emailNormalized?: true;
    emailVerifiedAt?: true;
    passwordHash?: true;
    passwordChangedAt?: true;
    mustChangePassword?: true;
    tempPasswordExpiresAt?: true;
    fullName?: true;
    phone?: true;
    phoneVerifiedAt?: true;
    verifiedPhone?: true;
    role?: true;
    status?: true;
    statusReason?: true;
    preferredLocale?: true;
    bio?: true;
    headline?: true;
    avatarMediaId?: true;
    failedLoginCount?: true;
    lockedUntil?: true;
    lastLoginAt?: true;
    firstTouchId?: true;
    signupTouchId?: true;
    createdById?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    email: string;
    emailNormalized: string;
    emailVerifiedAt: Date | null;
    passwordHash: string | null;
    passwordChangedAt: Date | null;
    mustChangePassword: boolean;
    tempPasswordExpiresAt: Date | null;
    fullName: string;
    phone: string | null;
    phoneVerifiedAt: Date | null;
    verifiedPhone: string | null;
    role: $Enums.UserRole;
    status: $Enums.UserStatus;
    statusReason: string | null;
    preferredLocale: $Enums.Locale;
    bio: string | null;
    headline: string | null;
    avatarMediaId: string | null;
    failedLoginCount: number;
    lockedUntil: Date | null;
    lastLoginAt: Date | null;
    firstTouchId: bigint | null;
    signupTouchId: bigint | null;
    createdById: string | null;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    emailNormalized?: Prisma.StringFilter<"User"> | string;
    emailVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordChangedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    mustChangePassword?: Prisma.BoolFilter<"User"> | boolean;
    tempPasswordExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    fullName?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    phoneVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    verifiedPhone?: Prisma.StringNullableFilter<"User"> | string | null;
    role?: Prisma.EnumUserRoleFilter<"User"> | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    statusReason?: Prisma.StringNullableFilter<"User"> | string | null;
    preferredLocale?: Prisma.EnumLocaleFilter<"User"> | $Enums.Locale;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    headline?: Prisma.StringNullableFilter<"User"> | string | null;
    avatarMediaId?: Prisma.StringNullableFilter<"User"> | string | null;
    failedLoginCount?: Prisma.IntFilter<"User"> | number;
    lockedUntil?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    firstTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    signupTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    createdById?: Prisma.StringNullableFilter<"User"> | string | null;
    lockVersion?: Prisma.IntFilter<"User"> | number;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    avatar?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    firstTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    signupTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    sessions?: Prisma.AuthSessionListRelationFilter;
    verificationTokens?: Prisma.VerificationTokenListRelationFilter;
    touches?: Prisma.AttributionTouchListRelationFilter;
    adminOfCourses?: Prisma.CourseListRelationFilter;
    teaching?: Prisma.CourseTeacherListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    lessonProgress?: Prisma.LessonProgressListRelationFilter;
    quizAttempts?: Prisma.QuizAttemptListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
    couponRedemptions?: Prisma.CouponRedemptionListRelationFilter;
    revenueShares?: Prisma.CourseRevenueShareListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
    payouts?: Prisma.TeacherPayoutListRelationFilter;
    reviews?: Prisma.CourseReviewListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
    contactMessages?: Prisma.ContactMessageListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    emailNormalized?: Prisma.SortOrder;
    emailVerifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordChangedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    mustChangePassword?: Prisma.SortOrder;
    tempPasswordExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    phoneVerifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedPhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    statusReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredLocale?: Prisma.SortOrder;
    bio?: Prisma.SortOrderInput | Prisma.SortOrder;
    headline?: Prisma.SortOrderInput | Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedLoginCount?: Prisma.SortOrder;
    lockedUntil?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    avatar?: Prisma.MediaAssetOrderByWithRelationInput;
    firstTouch?: Prisma.AttributionTouchOrderByWithRelationInput;
    signupTouch?: Prisma.AttributionTouchOrderByWithRelationInput;
    sessions?: Prisma.AuthSessionOrderByRelationAggregateInput;
    verificationTokens?: Prisma.VerificationTokenOrderByRelationAggregateInput;
    touches?: Prisma.AttributionTouchOrderByRelationAggregateInput;
    adminOfCourses?: Prisma.CourseOrderByRelationAggregateInput;
    teaching?: Prisma.CourseTeacherOrderByRelationAggregateInput;
    enrollments?: Prisma.EnrollmentOrderByRelationAggregateInput;
    lessonProgress?: Prisma.LessonProgressOrderByRelationAggregateInput;
    quizAttempts?: Prisma.QuizAttemptOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
    couponRedemptions?: Prisma.CouponRedemptionOrderByRelationAggregateInput;
    revenueShares?: Prisma.CourseRevenueShareOrderByRelationAggregateInput;
    earnings?: Prisma.TeacherEarningOrderByRelationAggregateInput;
    payouts?: Prisma.TeacherPayoutOrderByRelationAggregateInput;
    reviews?: Prisma.CourseReviewOrderByRelationAggregateInput;
    restoreRequests?: Prisma.NodeRestoreRequestOrderByRelationAggregateInput;
    contactMessages?: Prisma.ContactMessageOrderByRelationAggregateInput;
    _relevance?: Prisma.UserOrderByRelevanceInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    emailNormalized?: string;
    verifiedPhone?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    email?: Prisma.StringFilter<"User"> | string;
    emailVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordChangedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    mustChangePassword?: Prisma.BoolFilter<"User"> | boolean;
    tempPasswordExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    fullName?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    phoneVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    role?: Prisma.EnumUserRoleFilter<"User"> | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    statusReason?: Prisma.StringNullableFilter<"User"> | string | null;
    preferredLocale?: Prisma.EnumLocaleFilter<"User"> | $Enums.Locale;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    headline?: Prisma.StringNullableFilter<"User"> | string | null;
    avatarMediaId?: Prisma.StringNullableFilter<"User"> | string | null;
    failedLoginCount?: Prisma.IntFilter<"User"> | number;
    lockedUntil?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    firstTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    signupTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    createdById?: Prisma.StringNullableFilter<"User"> | string | null;
    lockVersion?: Prisma.IntFilter<"User"> | number;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    avatar?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    firstTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    signupTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    sessions?: Prisma.AuthSessionListRelationFilter;
    verificationTokens?: Prisma.VerificationTokenListRelationFilter;
    touches?: Prisma.AttributionTouchListRelationFilter;
    adminOfCourses?: Prisma.CourseListRelationFilter;
    teaching?: Prisma.CourseTeacherListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    lessonProgress?: Prisma.LessonProgressListRelationFilter;
    quizAttempts?: Prisma.QuizAttemptListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
    couponRedemptions?: Prisma.CouponRedemptionListRelationFilter;
    revenueShares?: Prisma.CourseRevenueShareListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
    payouts?: Prisma.TeacherPayoutListRelationFilter;
    reviews?: Prisma.CourseReviewListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
    contactMessages?: Prisma.ContactMessageListRelationFilter;
}, "id" | "emailNormalized" | "verifiedPhone">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    emailNormalized?: Prisma.SortOrder;
    emailVerifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordChangedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    mustChangePassword?: Prisma.SortOrder;
    tempPasswordExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    phoneVerifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedPhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    statusReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredLocale?: Prisma.SortOrder;
    bio?: Prisma.SortOrderInput | Prisma.SortOrder;
    headline?: Prisma.SortOrderInput | Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedLoginCount?: Prisma.SortOrder;
    lockedUntil?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _avg?: Prisma.UserAvgOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
    _sum?: Prisma.UserSumOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    emailNormalized?: Prisma.StringWithAggregatesFilter<"User"> | string;
    emailVerifiedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    passwordHash?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    passwordChangedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    mustChangePassword?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    tempPasswordExpiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    fullName?: Prisma.StringWithAggregatesFilter<"User"> | string;
    phone?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    phoneVerifiedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    verifiedPhone?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    role?: Prisma.EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole;
    status?: Prisma.EnumUserStatusWithAggregatesFilter<"User"> | $Enums.UserStatus;
    statusReason?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    preferredLocale?: Prisma.EnumLocaleWithAggregatesFilter<"User"> | $Enums.Locale;
    bio?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    headline?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    avatarMediaId?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    failedLoginCount?: Prisma.IntWithAggregatesFilter<"User"> | number;
    lockedUntil?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    lastLoginAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    firstTouchId?: Prisma.BigIntNullableWithAggregatesFilter<"User"> | bigint | number | null;
    signupTouchId?: Prisma.BigIntNullableWithAggregatesFilter<"User"> | bigint | number | null;
    createdById?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    lockVersion?: Prisma.IntWithAggregatesFilter<"User"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserOrderByRelevanceInput = {
    fields: Prisma.UserOrderByRelevanceFieldEnum | Prisma.UserOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    emailNormalized?: Prisma.SortOrder;
    emailVerifiedAt?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    passwordChangedAt?: Prisma.SortOrder;
    mustChangePassword?: Prisma.SortOrder;
    tempPasswordExpiresAt?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    phoneVerifiedAt?: Prisma.SortOrder;
    verifiedPhone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    statusReason?: Prisma.SortOrder;
    preferredLocale?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    headline?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    failedLoginCount?: Prisma.SortOrder;
    lockedUntil?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserAvgOrderByAggregateInput = {
    failedLoginCount?: Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    emailNormalized?: Prisma.SortOrder;
    emailVerifiedAt?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    passwordChangedAt?: Prisma.SortOrder;
    mustChangePassword?: Prisma.SortOrder;
    tempPasswordExpiresAt?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    phoneVerifiedAt?: Prisma.SortOrder;
    verifiedPhone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    statusReason?: Prisma.SortOrder;
    preferredLocale?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    headline?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    failedLoginCount?: Prisma.SortOrder;
    lockedUntil?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    emailNormalized?: Prisma.SortOrder;
    emailVerifiedAt?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    passwordChangedAt?: Prisma.SortOrder;
    mustChangePassword?: Prisma.SortOrder;
    tempPasswordExpiresAt?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    phoneVerifiedAt?: Prisma.SortOrder;
    verifiedPhone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    statusReason?: Prisma.SortOrder;
    preferredLocale?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    headline?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    failedLoginCount?: Prisma.SortOrder;
    lockedUntil?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserSumOrderByAggregateInput = {
    failedLoginCount?: Prisma.SortOrder;
    firstTouchId?: Prisma.SortOrder;
    signupTouchId?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type UserListRelationFilter = {
    every?: Prisma.UserWhereInput;
    some?: Prisma.UserWhereInput;
    none?: Prisma.UserWhereInput;
};
export type UserOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole;
};
export type EnumUserStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserStatus;
};
export type EnumLocaleFieldUpdateOperationsInput = {
    set?: $Enums.Locale;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type UserCreateNestedOneWithoutSessionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    upsert?: Prisma.UserUpsertWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSessionsInput, Prisma.UserUpdateWithoutSessionsInput>, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserCreateNestedOneWithoutVerificationTokensInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutVerificationTokensInput, Prisma.UserUncheckedCreateWithoutVerificationTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutVerificationTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutVerificationTokensNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutVerificationTokensInput, Prisma.UserUncheckedCreateWithoutVerificationTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutVerificationTokensInput;
    upsert?: Prisma.UserUpsertWithoutVerificationTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutVerificationTokensInput, Prisma.UserUpdateWithoutVerificationTokensInput>, Prisma.UserUncheckedUpdateWithoutVerificationTokensInput>;
};
export type UserCreateNestedOneWithoutTouchesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTouchesInput, Prisma.UserUncheckedCreateWithoutTouchesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTouchesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedManyWithoutFirstTouchInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput> | Prisma.UserCreateWithoutFirstTouchInput[] | Prisma.UserUncheckedCreateWithoutFirstTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFirstTouchInput | Prisma.UserCreateOrConnectWithoutFirstTouchInput[];
    createMany?: Prisma.UserCreateManyFirstTouchInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserCreateNestedManyWithoutSignupTouchInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput> | Prisma.UserCreateWithoutSignupTouchInput[] | Prisma.UserUncheckedCreateWithoutSignupTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSignupTouchInput | Prisma.UserCreateOrConnectWithoutSignupTouchInput[];
    createMany?: Prisma.UserCreateManySignupTouchInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutFirstTouchInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput> | Prisma.UserCreateWithoutFirstTouchInput[] | Prisma.UserUncheckedCreateWithoutFirstTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFirstTouchInput | Prisma.UserCreateOrConnectWithoutFirstTouchInput[];
    createMany?: Prisma.UserCreateManyFirstTouchInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutSignupTouchInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput> | Prisma.UserCreateWithoutSignupTouchInput[] | Prisma.UserUncheckedCreateWithoutSignupTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSignupTouchInput | Prisma.UserCreateOrConnectWithoutSignupTouchInput[];
    createMany?: Prisma.UserCreateManySignupTouchInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateOneWithoutTouchesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTouchesInput, Prisma.UserUncheckedCreateWithoutTouchesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTouchesInput;
    upsert?: Prisma.UserUpsertWithoutTouchesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutTouchesInput, Prisma.UserUpdateWithoutTouchesInput>, Prisma.UserUncheckedUpdateWithoutTouchesInput>;
};
export type UserUpdateManyWithoutFirstTouchNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput> | Prisma.UserCreateWithoutFirstTouchInput[] | Prisma.UserUncheckedCreateWithoutFirstTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFirstTouchInput | Prisma.UserCreateOrConnectWithoutFirstTouchInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutFirstTouchInput | Prisma.UserUpsertWithWhereUniqueWithoutFirstTouchInput[];
    createMany?: Prisma.UserCreateManyFirstTouchInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutFirstTouchInput | Prisma.UserUpdateWithWhereUniqueWithoutFirstTouchInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutFirstTouchInput | Prisma.UserUpdateManyWithWhereWithoutFirstTouchInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUpdateManyWithoutSignupTouchNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput> | Prisma.UserCreateWithoutSignupTouchInput[] | Prisma.UserUncheckedCreateWithoutSignupTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSignupTouchInput | Prisma.UserCreateOrConnectWithoutSignupTouchInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSignupTouchInput | Prisma.UserUpsertWithWhereUniqueWithoutSignupTouchInput[];
    createMany?: Prisma.UserCreateManySignupTouchInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSignupTouchInput | Prisma.UserUpdateWithWhereUniqueWithoutSignupTouchInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSignupTouchInput | Prisma.UserUpdateManyWithWhereWithoutSignupTouchInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutFirstTouchNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput> | Prisma.UserCreateWithoutFirstTouchInput[] | Prisma.UserUncheckedCreateWithoutFirstTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFirstTouchInput | Prisma.UserCreateOrConnectWithoutFirstTouchInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutFirstTouchInput | Prisma.UserUpsertWithWhereUniqueWithoutFirstTouchInput[];
    createMany?: Prisma.UserCreateManyFirstTouchInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutFirstTouchInput | Prisma.UserUpdateWithWhereUniqueWithoutFirstTouchInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutFirstTouchInput | Prisma.UserUpdateManyWithWhereWithoutFirstTouchInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutSignupTouchNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput> | Prisma.UserCreateWithoutSignupTouchInput[] | Prisma.UserUncheckedCreateWithoutSignupTouchInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSignupTouchInput | Prisma.UserCreateOrConnectWithoutSignupTouchInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSignupTouchInput | Prisma.UserUpsertWithWhereUniqueWithoutSignupTouchInput[];
    createMany?: Prisma.UserCreateManySignupTouchInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSignupTouchInput | Prisma.UserUpdateWithWhereUniqueWithoutSignupTouchInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSignupTouchInput | Prisma.UserUpdateManyWithWhereWithoutSignupTouchInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutAdminOfCoursesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdminOfCoursesInput, Prisma.UserUncheckedCreateWithoutAdminOfCoursesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdminOfCoursesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAdminOfCoursesInput, Prisma.UserUncheckedCreateWithoutAdminOfCoursesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdminOfCoursesInput;
    upsert?: Prisma.UserUpsertWithoutAdminOfCoursesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAdminOfCoursesInput, Prisma.UserUpdateWithoutAdminOfCoursesInput>, Prisma.UserUncheckedUpdateWithoutAdminOfCoursesInput>;
};
export type UserCreateNestedOneWithoutTeachingInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeachingInput, Prisma.UserUncheckedCreateWithoutTeachingInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeachingInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutTeachingNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeachingInput, Prisma.UserUncheckedCreateWithoutTeachingInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeachingInput;
    upsert?: Prisma.UserUpsertWithoutTeachingInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutTeachingInput, Prisma.UserUpdateWithoutTeachingInput>, Prisma.UserUncheckedUpdateWithoutTeachingInput>;
};
export type UserCreateNestedManyWithoutAvatarInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput> | Prisma.UserCreateWithoutAvatarInput[] | Prisma.UserUncheckedCreateWithoutAvatarInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAvatarInput | Prisma.UserCreateOrConnectWithoutAvatarInput[];
    createMany?: Prisma.UserCreateManyAvatarInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutAvatarInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput> | Prisma.UserCreateWithoutAvatarInput[] | Prisma.UserUncheckedCreateWithoutAvatarInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAvatarInput | Prisma.UserCreateOrConnectWithoutAvatarInput[];
    createMany?: Prisma.UserCreateManyAvatarInputEnvelope;
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateManyWithoutAvatarNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput> | Prisma.UserCreateWithoutAvatarInput[] | Prisma.UserUncheckedCreateWithoutAvatarInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAvatarInput | Prisma.UserCreateOrConnectWithoutAvatarInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutAvatarInput | Prisma.UserUpsertWithWhereUniqueWithoutAvatarInput[];
    createMany?: Prisma.UserCreateManyAvatarInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutAvatarInput | Prisma.UserUpdateWithWhereUniqueWithoutAvatarInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutAvatarInput | Prisma.UserUpdateManyWithWhereWithoutAvatarInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutAvatarNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput> | Prisma.UserCreateWithoutAvatarInput[] | Prisma.UserUncheckedCreateWithoutAvatarInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAvatarInput | Prisma.UserCreateOrConnectWithoutAvatarInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutAvatarInput | Prisma.UserUpsertWithWhereUniqueWithoutAvatarInput[];
    createMany?: Prisma.UserCreateManyAvatarInputEnvelope;
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutAvatarInput | Prisma.UserUpdateWithWhereUniqueWithoutAvatarInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutAvatarInput | Prisma.UserUpdateManyWithWhereWithoutAvatarInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutQuizAttemptsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutQuizAttemptsInput, Prisma.UserUncheckedCreateWithoutQuizAttemptsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutQuizAttemptsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutQuizAttemptsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutQuizAttemptsInput, Prisma.UserUncheckedCreateWithoutQuizAttemptsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutQuizAttemptsInput;
    upsert?: Prisma.UserUpsertWithoutQuizAttemptsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutQuizAttemptsInput, Prisma.UserUpdateWithoutQuizAttemptsInput>, Prisma.UserUncheckedUpdateWithoutQuizAttemptsInput>;
};
export type UserCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEnrollmentsInput, Prisma.UserUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEnrollmentsInput, Prisma.UserUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.UserUpsertWithoutEnrollmentsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.UserUpdateWithoutEnrollmentsInput>, Prisma.UserUncheckedUpdateWithoutEnrollmentsInput>;
};
export type UserCreateNestedOneWithoutLessonProgressInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLessonProgressInput, Prisma.UserUncheckedCreateWithoutLessonProgressInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLessonProgressInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutLessonProgressNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLessonProgressInput, Prisma.UserUncheckedCreateWithoutLessonProgressInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLessonProgressInput;
    upsert?: Prisma.UserUpsertWithoutLessonProgressInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutLessonProgressInput, Prisma.UserUpdateWithoutLessonProgressInput>, Prisma.UserUncheckedUpdateWithoutLessonProgressInput>;
};
export type UserCreateNestedOneWithoutCouponRedemptionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCouponRedemptionsInput, Prisma.UserUncheckedCreateWithoutCouponRedemptionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCouponRedemptionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCouponRedemptionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCouponRedemptionsInput, Prisma.UserUncheckedCreateWithoutCouponRedemptionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCouponRedemptionsInput;
    upsert?: Prisma.UserUpsertWithoutCouponRedemptionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCouponRedemptionsInput, Prisma.UserUpdateWithoutCouponRedemptionsInput>, Prisma.UserUncheckedUpdateWithoutCouponRedemptionsInput>;
};
export type UserCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.UserUpsertWithoutOrdersInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutOrdersInput, Prisma.UserUpdateWithoutOrdersInput>, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
};
export type UserCreateNestedOneWithoutRevenueSharesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRevenueSharesInput, Prisma.UserUncheckedCreateWithoutRevenueSharesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRevenueSharesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutRevenueSharesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRevenueSharesInput, Prisma.UserUncheckedCreateWithoutRevenueSharesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRevenueSharesInput;
    upsert?: Prisma.UserUpsertWithoutRevenueSharesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutRevenueSharesInput, Prisma.UserUpdateWithoutRevenueSharesInput>, Prisma.UserUncheckedUpdateWithoutRevenueSharesInput>;
};
export type UserCreateNestedOneWithoutEarningsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEarningsInput, Prisma.UserUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEarningsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutEarningsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEarningsInput, Prisma.UserUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEarningsInput;
    upsert?: Prisma.UserUpsertWithoutEarningsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutEarningsInput, Prisma.UserUpdateWithoutEarningsInput>, Prisma.UserUncheckedUpdateWithoutEarningsInput>;
};
export type UserCreateNestedOneWithoutPayoutsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPayoutsInput, Prisma.UserUncheckedCreateWithoutPayoutsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPayoutsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutPayoutsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPayoutsInput, Prisma.UserUncheckedCreateWithoutPayoutsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPayoutsInput;
    upsert?: Prisma.UserUpsertWithoutPayoutsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutPayoutsInput, Prisma.UserUpdateWithoutPayoutsInput>, Prisma.UserUncheckedUpdateWithoutPayoutsInput>;
};
export type UserCreateNestedOneWithoutReviewsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReviewsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutReviewsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReviewsInput;
    upsert?: Prisma.UserUpsertWithoutReviewsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReviewsInput, Prisma.UserUpdateWithoutReviewsInput>, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
};
export type UserCreateNestedOneWithoutRestoreRequestsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRestoreRequestsInput, Prisma.UserUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRestoreRequestsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutRestoreRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRestoreRequestsInput, Prisma.UserUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRestoreRequestsInput;
    upsert?: Prisma.UserUpsertWithoutRestoreRequestsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutRestoreRequestsInput, Prisma.UserUpdateWithoutRestoreRequestsInput>, Prisma.UserUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type UserCreateNestedOneWithoutContactMessagesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutContactMessagesInput, Prisma.UserUncheckedCreateWithoutContactMessagesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutContactMessagesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutContactMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutContactMessagesInput, Prisma.UserUncheckedCreateWithoutContactMessagesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutContactMessagesInput;
    upsert?: Prisma.UserUpsertWithoutContactMessagesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutContactMessagesInput, Prisma.UserUpdateWithoutContactMessagesInput>, Prisma.UserUncheckedUpdateWithoutContactMessagesInput>;
};
export type UserCreateWithoutSessionsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutSessionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
};
export type UserUpsertWithoutSessionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutVerificationTokensInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutVerificationTokensInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutVerificationTokensInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutVerificationTokensInput, Prisma.UserUncheckedCreateWithoutVerificationTokensInput>;
};
export type UserUpsertWithoutVerificationTokensInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutVerificationTokensInput, Prisma.UserUncheckedUpdateWithoutVerificationTokensInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutVerificationTokensInput, Prisma.UserUncheckedCreateWithoutVerificationTokensInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutVerificationTokensInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutVerificationTokensInput, Prisma.UserUncheckedUpdateWithoutVerificationTokensInput>;
};
export type UserUpdateWithoutVerificationTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutVerificationTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutTouchesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutTouchesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutTouchesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTouchesInput, Prisma.UserUncheckedCreateWithoutTouchesInput>;
};
export type UserCreateWithoutFirstTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutFirstTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutFirstTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput>;
};
export type UserCreateManyFirstTouchInputEnvelope = {
    data: Prisma.UserCreateManyFirstTouchInput | Prisma.UserCreateManyFirstTouchInput[];
    skipDuplicates?: boolean;
};
export type UserCreateWithoutSignupTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutSignupTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutSignupTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput>;
};
export type UserCreateManySignupTouchInputEnvelope = {
    data: Prisma.UserCreateManySignupTouchInput | Prisma.UserCreateManySignupTouchInput[];
    skipDuplicates?: boolean;
};
export type UserUpsertWithoutTouchesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutTouchesInput, Prisma.UserUncheckedUpdateWithoutTouchesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTouchesInput, Prisma.UserUncheckedCreateWithoutTouchesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutTouchesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTouchesInput, Prisma.UserUncheckedUpdateWithoutTouchesInput>;
};
export type UserUpdateWithoutTouchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutTouchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUpsertWithWhereUniqueWithoutFirstTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutFirstTouchInput, Prisma.UserUncheckedUpdateWithoutFirstTouchInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutFirstTouchInput, Prisma.UserUncheckedCreateWithoutFirstTouchInput>;
};
export type UserUpdateWithWhereUniqueWithoutFirstTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutFirstTouchInput, Prisma.UserUncheckedUpdateWithoutFirstTouchInput>;
};
export type UserUpdateManyWithWhereWithoutFirstTouchInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutFirstTouchInput>;
};
export type UserScalarWhereInput = {
    AND?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    OR?: Prisma.UserScalarWhereInput[];
    NOT?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    emailNormalized?: Prisma.StringFilter<"User"> | string;
    emailVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    passwordHash?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordChangedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    mustChangePassword?: Prisma.BoolFilter<"User"> | boolean;
    tempPasswordExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    fullName?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringNullableFilter<"User"> | string | null;
    phoneVerifiedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    verifiedPhone?: Prisma.StringNullableFilter<"User"> | string | null;
    role?: Prisma.EnumUserRoleFilter<"User"> | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    statusReason?: Prisma.StringNullableFilter<"User"> | string | null;
    preferredLocale?: Prisma.EnumLocaleFilter<"User"> | $Enums.Locale;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    headline?: Prisma.StringNullableFilter<"User"> | string | null;
    avatarMediaId?: Prisma.StringNullableFilter<"User"> | string | null;
    failedLoginCount?: Prisma.IntFilter<"User"> | number;
    lockedUntil?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    firstTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    signupTouchId?: Prisma.BigIntNullableFilter<"User"> | bigint | number | null;
    createdById?: Prisma.StringNullableFilter<"User"> | string | null;
    lockVersion?: Prisma.IntFilter<"User"> | number;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
};
export type UserUpsertWithWhereUniqueWithoutSignupTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutSignupTouchInput, Prisma.UserUncheckedUpdateWithoutSignupTouchInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSignupTouchInput, Prisma.UserUncheckedCreateWithoutSignupTouchInput>;
};
export type UserUpdateWithWhereUniqueWithoutSignupTouchInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSignupTouchInput, Prisma.UserUncheckedUpdateWithoutSignupTouchInput>;
};
export type UserUpdateManyWithWhereWithoutSignupTouchInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutSignupTouchInput>;
};
export type UserCreateWithoutAdminOfCoursesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutAdminOfCoursesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutAdminOfCoursesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdminOfCoursesInput, Prisma.UserUncheckedCreateWithoutAdminOfCoursesInput>;
};
export type UserUpsertWithoutAdminOfCoursesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAdminOfCoursesInput, Prisma.UserUncheckedUpdateWithoutAdminOfCoursesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAdminOfCoursesInput, Prisma.UserUncheckedCreateWithoutAdminOfCoursesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAdminOfCoursesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAdminOfCoursesInput, Prisma.UserUncheckedUpdateWithoutAdminOfCoursesInput>;
};
export type UserUpdateWithoutAdminOfCoursesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutAdminOfCoursesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutTeachingInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutTeachingInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutTeachingInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeachingInput, Prisma.UserUncheckedCreateWithoutTeachingInput>;
};
export type UserUpsertWithoutTeachingInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutTeachingInput, Prisma.UserUncheckedUpdateWithoutTeachingInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeachingInput, Prisma.UserUncheckedCreateWithoutTeachingInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutTeachingInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTeachingInput, Prisma.UserUncheckedUpdateWithoutTeachingInput>;
};
export type UserUpdateWithoutTeachingInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutTeachingInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutAvatarInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutAvatarInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutAvatarInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput>;
};
export type UserCreateManyAvatarInputEnvelope = {
    data: Prisma.UserCreateManyAvatarInput | Prisma.UserCreateManyAvatarInput[];
    skipDuplicates?: boolean;
};
export type UserUpsertWithWhereUniqueWithoutAvatarInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutAvatarInput, Prisma.UserUncheckedUpdateWithoutAvatarInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAvatarInput, Prisma.UserUncheckedCreateWithoutAvatarInput>;
};
export type UserUpdateWithWhereUniqueWithoutAvatarInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAvatarInput, Prisma.UserUncheckedUpdateWithoutAvatarInput>;
};
export type UserUpdateManyWithWhereWithoutAvatarInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutAvatarInput>;
};
export type UserCreateWithoutQuizAttemptsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutQuizAttemptsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutQuizAttemptsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutQuizAttemptsInput, Prisma.UserUncheckedCreateWithoutQuizAttemptsInput>;
};
export type UserUpsertWithoutQuizAttemptsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutQuizAttemptsInput, Prisma.UserUncheckedUpdateWithoutQuizAttemptsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutQuizAttemptsInput, Prisma.UserUncheckedCreateWithoutQuizAttemptsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutQuizAttemptsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutQuizAttemptsInput, Prisma.UserUncheckedUpdateWithoutQuizAttemptsInput>;
};
export type UserUpdateWithoutQuizAttemptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutQuizAttemptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutEnrollmentsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutEnrollmentsInput, Prisma.UserUncheckedCreateWithoutEnrollmentsInput>;
};
export type UserUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutEnrollmentsInput, Prisma.UserUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutEnrollmentsInput, Prisma.UserUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutEnrollmentsInput, Prisma.UserUncheckedUpdateWithoutEnrollmentsInput>;
};
export type UserUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutLessonProgressInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutLessonProgressInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutLessonProgressInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutLessonProgressInput, Prisma.UserUncheckedCreateWithoutLessonProgressInput>;
};
export type UserUpsertWithoutLessonProgressInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutLessonProgressInput, Prisma.UserUncheckedUpdateWithoutLessonProgressInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutLessonProgressInput, Prisma.UserUncheckedCreateWithoutLessonProgressInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutLessonProgressInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutLessonProgressInput, Prisma.UserUncheckedUpdateWithoutLessonProgressInput>;
};
export type UserUpdateWithoutLessonProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutLessonProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutCouponRedemptionsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutCouponRedemptionsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutCouponRedemptionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCouponRedemptionsInput, Prisma.UserUncheckedCreateWithoutCouponRedemptionsInput>;
};
export type UserUpsertWithoutCouponRedemptionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCouponRedemptionsInput, Prisma.UserUncheckedUpdateWithoutCouponRedemptionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCouponRedemptionsInput, Prisma.UserUncheckedCreateWithoutCouponRedemptionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCouponRedemptionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCouponRedemptionsInput, Prisma.UserUncheckedUpdateWithoutCouponRedemptionsInput>;
};
export type UserUpdateWithoutCouponRedemptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutCouponRedemptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutOrdersInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutOrdersInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutOrdersInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
};
export type UserUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutOrdersInput, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutOrdersInput, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
};
export type UserUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutRevenueSharesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutRevenueSharesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutRevenueSharesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutRevenueSharesInput, Prisma.UserUncheckedCreateWithoutRevenueSharesInput>;
};
export type UserUpsertWithoutRevenueSharesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutRevenueSharesInput, Prisma.UserUncheckedUpdateWithoutRevenueSharesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutRevenueSharesInput, Prisma.UserUncheckedCreateWithoutRevenueSharesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutRevenueSharesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutRevenueSharesInput, Prisma.UserUncheckedUpdateWithoutRevenueSharesInput>;
};
export type UserUpdateWithoutRevenueSharesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutRevenueSharesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutEarningsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutEarningsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutEarningsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutEarningsInput, Prisma.UserUncheckedCreateWithoutEarningsInput>;
};
export type UserUpsertWithoutEarningsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutEarningsInput, Prisma.UserUncheckedUpdateWithoutEarningsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutEarningsInput, Prisma.UserUncheckedCreateWithoutEarningsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutEarningsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutEarningsInput, Prisma.UserUncheckedUpdateWithoutEarningsInput>;
};
export type UserUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutPayoutsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutPayoutsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutPayoutsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutPayoutsInput, Prisma.UserUncheckedCreateWithoutPayoutsInput>;
};
export type UserUpsertWithoutPayoutsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutPayoutsInput, Prisma.UserUncheckedUpdateWithoutPayoutsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutPayoutsInput, Prisma.UserUncheckedCreateWithoutPayoutsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutPayoutsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutPayoutsInput, Prisma.UserUncheckedUpdateWithoutPayoutsInput>;
};
export type UserUpdateWithoutPayoutsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutPayoutsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutReviewsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutReviewsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutReviewsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
};
export type UserUpsertWithoutReviewsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReviewsInput, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReviewsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReviewsInput, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
};
export type UserUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutRestoreRequestsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    contactMessages?: Prisma.ContactMessageCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutRestoreRequestsInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    contactMessages?: Prisma.ContactMessageUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutRestoreRequestsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutRestoreRequestsInput, Prisma.UserUncheckedCreateWithoutRestoreRequestsInput>;
};
export type UserUpsertWithoutRestoreRequestsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutRestoreRequestsInput, Prisma.UserUncheckedUpdateWithoutRestoreRequestsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutRestoreRequestsInput, Prisma.UserUncheckedCreateWithoutRestoreRequestsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutRestoreRequestsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutRestoreRequestsInput, Prisma.UserUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type UserUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutContactMessagesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatar?: Prisma.MediaAssetCreateNestedOneWithoutAvatarOfInput;
    firstTouch?: Prisma.AttributionTouchCreateNestedOneWithoutFirstTouchOfInput;
    signupTouch?: Prisma.AttributionTouchCreateNestedOneWithoutSignupOfInput;
    sessions?: Prisma.AuthSessionCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutRequestedByInput;
};
export type UserUncheckedCreateWithoutContactMessagesInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.AuthSessionUncheckedCreateNestedManyWithoutUserInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedCreateNestedManyWithoutUserInput;
    touches?: Prisma.AttributionTouchUncheckedCreateNestedManyWithoutUserInput;
    adminOfCourses?: Prisma.CourseUncheckedCreateNestedManyWithoutCourseAdminInput;
    teaching?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutUserInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutUserInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutUserInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutUserInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput;
    payouts?: Prisma.TeacherPayoutUncheckedCreateNestedManyWithoutTeacherInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutUserInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutRequestedByInput;
};
export type UserCreateOrConnectWithoutContactMessagesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutContactMessagesInput, Prisma.UserUncheckedCreateWithoutContactMessagesInput>;
};
export type UserUpsertWithoutContactMessagesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutContactMessagesInput, Prisma.UserUncheckedUpdateWithoutContactMessagesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutContactMessagesInput, Prisma.UserUncheckedCreateWithoutContactMessagesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutContactMessagesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutContactMessagesInput, Prisma.UserUncheckedUpdateWithoutContactMessagesInput>;
};
export type UserUpdateWithoutContactMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
};
export type UserUncheckedUpdateWithoutContactMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
};
export type UserCreateManyFirstTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserCreateManySignupTouchInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    avatarMediaId?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateWithoutFirstTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutFirstTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutFirstTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUpdateWithoutSignupTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatar?: Prisma.MediaAssetUpdateOneWithoutAvatarOfNestedInput;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutSignupTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutSignupTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avatarMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCreateManyAvatarInput = {
    id?: string;
    email: string;
    emailNormalized?: string;
    emailVerifiedAt?: Date | string | null;
    passwordHash?: string | null;
    passwordChangedAt?: Date | string | null;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: Date | string | null;
    fullName: string;
    phone?: string | null;
    phoneVerifiedAt?: Date | string | null;
    verifiedPhone?: string | null;
    role?: $Enums.UserRole;
    status?: $Enums.UserStatus;
    statusReason?: string | null;
    preferredLocale?: $Enums.Locale;
    bio?: string | null;
    headline?: string | null;
    failedLoginCount?: number;
    lockedUntil?: Date | string | null;
    lastLoginAt?: Date | string | null;
    firstTouchId?: bigint | number | null;
    signupTouchId?: bigint | number | null;
    createdById?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateWithoutAvatarInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouch?: Prisma.AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput;
    signupTouch?: Prisma.AttributionTouchUpdateOneWithoutSignupOfNestedInput;
    sessions?: Prisma.AuthSessionUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutAvatarInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.AuthSessionUncheckedUpdateManyWithoutUserNestedInput;
    verificationTokens?: Prisma.VerificationTokenUncheckedUpdateManyWithoutUserNestedInput;
    touches?: Prisma.AttributionTouchUncheckedUpdateManyWithoutUserNestedInput;
    adminOfCourses?: Prisma.CourseUncheckedUpdateManyWithoutCourseAdminNestedInput;
    teaching?: Prisma.CourseTeacherUncheckedUpdateManyWithoutUserNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutUserNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutUserNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
    couponRedemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutUserNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput;
    payouts?: Prisma.TeacherPayoutUncheckedUpdateManyWithoutTeacherNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutUserNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutRequestedByNestedInput;
    contactMessages?: Prisma.ContactMessageUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutAvatarInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    emailNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    emailVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    passwordHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordChangedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    mustChangePassword?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    tempPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phoneVerifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    verifiedPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    statusReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLocale?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    headline?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failedLoginCount?: Prisma.IntFieldUpdateOperationsInput | number;
    lockedUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    signupTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type UserCountOutputType
 */
export type UserCountOutputType = {
    sessions: number;
    verificationTokens: number;
    touches: number;
    adminOfCourses: number;
    teaching: number;
    enrollments: number;
    lessonProgress: number;
    quizAttempts: number;
    orders: number;
    couponRedemptions: number;
    revenueShares: number;
    earnings: number;
    payouts: number;
    reviews: number;
    restoreRequests: number;
    contactMessages: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs;
    verificationTokens?: boolean | UserCountOutputTypeCountVerificationTokensArgs;
    touches?: boolean | UserCountOutputTypeCountTouchesArgs;
    adminOfCourses?: boolean | UserCountOutputTypeCountAdminOfCoursesArgs;
    teaching?: boolean | UserCountOutputTypeCountTeachingArgs;
    enrollments?: boolean | UserCountOutputTypeCountEnrollmentsArgs;
    lessonProgress?: boolean | UserCountOutputTypeCountLessonProgressArgs;
    quizAttempts?: boolean | UserCountOutputTypeCountQuizAttemptsArgs;
    orders?: boolean | UserCountOutputTypeCountOrdersArgs;
    couponRedemptions?: boolean | UserCountOutputTypeCountCouponRedemptionsArgs;
    revenueShares?: boolean | UserCountOutputTypeCountRevenueSharesArgs;
    earnings?: boolean | UserCountOutputTypeCountEarningsArgs;
    payouts?: boolean | UserCountOutputTypeCountPayoutsArgs;
    reviews?: boolean | UserCountOutputTypeCountReviewsArgs;
    restoreRequests?: boolean | UserCountOutputTypeCountRestoreRequestsArgs;
    contactMessages?: boolean | UserCountOutputTypeCountContactMessagesArgs;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuthSessionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountVerificationTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VerificationTokenWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTouchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttributionTouchWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAdminOfCoursesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTeachingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseTeacherWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EnrollmentWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountLessonProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LessonProgressWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountQuizAttemptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuizAttemptWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCouponRedemptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CouponRedemptionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountRevenueSharesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseRevenueShareWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountEarningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherEarningWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountPayoutsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherPayoutWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountReviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseReviewWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountRestoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NodeRestoreRequestWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountContactMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContactMessageWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    emailNormalized?: boolean;
    emailVerifiedAt?: boolean;
    passwordHash?: boolean;
    passwordChangedAt?: boolean;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: boolean;
    fullName?: boolean;
    phone?: boolean;
    phoneVerifiedAt?: boolean;
    verifiedPhone?: boolean;
    role?: boolean;
    status?: boolean;
    statusReason?: boolean;
    preferredLocale?: boolean;
    bio?: boolean;
    headline?: boolean;
    avatarMediaId?: boolean;
    failedLoginCount?: boolean;
    lockedUntil?: boolean;
    lastLoginAt?: boolean;
    firstTouchId?: boolean;
    signupTouchId?: boolean;
    createdById?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    avatar?: boolean | Prisma.User$avatarArgs<ExtArgs>;
    firstTouch?: boolean | Prisma.User$firstTouchArgs<ExtArgs>;
    signupTouch?: boolean | Prisma.User$signupTouchArgs<ExtArgs>;
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    verificationTokens?: boolean | Prisma.User$verificationTokensArgs<ExtArgs>;
    touches?: boolean | Prisma.User$touchesArgs<ExtArgs>;
    adminOfCourses?: boolean | Prisma.User$adminOfCoursesArgs<ExtArgs>;
    teaching?: boolean | Prisma.User$teachingArgs<ExtArgs>;
    enrollments?: boolean | Prisma.User$enrollmentsArgs<ExtArgs>;
    lessonProgress?: boolean | Prisma.User$lessonProgressArgs<ExtArgs>;
    quizAttempts?: boolean | Prisma.User$quizAttemptsArgs<ExtArgs>;
    orders?: boolean | Prisma.User$ordersArgs<ExtArgs>;
    couponRedemptions?: boolean | Prisma.User$couponRedemptionsArgs<ExtArgs>;
    revenueShares?: boolean | Prisma.User$revenueSharesArgs<ExtArgs>;
    earnings?: boolean | Prisma.User$earningsArgs<ExtArgs>;
    payouts?: boolean | Prisma.User$payoutsArgs<ExtArgs>;
    reviews?: boolean | Prisma.User$reviewsArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.User$restoreRequestsArgs<ExtArgs>;
    contactMessages?: boolean | Prisma.User$contactMessagesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    email?: boolean;
    emailNormalized?: boolean;
    emailVerifiedAt?: boolean;
    passwordHash?: boolean;
    passwordChangedAt?: boolean;
    mustChangePassword?: boolean;
    tempPasswordExpiresAt?: boolean;
    fullName?: boolean;
    phone?: boolean;
    phoneVerifiedAt?: boolean;
    verifiedPhone?: boolean;
    role?: boolean;
    status?: boolean;
    statusReason?: boolean;
    preferredLocale?: boolean;
    bio?: boolean;
    headline?: boolean;
    avatarMediaId?: boolean;
    failedLoginCount?: boolean;
    lockedUntil?: boolean;
    lastLoginAt?: boolean;
    firstTouchId?: boolean;
    signupTouchId?: boolean;
    createdById?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "emailNormalized" | "emailVerifiedAt" | "passwordHash" | "passwordChangedAt" | "mustChangePassword" | "tempPasswordExpiresAt" | "fullName" | "phone" | "phoneVerifiedAt" | "verifiedPhone" | "role" | "status" | "statusReason" | "preferredLocale" | "bio" | "headline" | "avatarMediaId" | "failedLoginCount" | "lockedUntil" | "lastLoginAt" | "firstTouchId" | "signupTouchId" | "createdById" | "lockVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    avatar?: boolean | Prisma.User$avatarArgs<ExtArgs>;
    firstTouch?: boolean | Prisma.User$firstTouchArgs<ExtArgs>;
    signupTouch?: boolean | Prisma.User$signupTouchArgs<ExtArgs>;
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    verificationTokens?: boolean | Prisma.User$verificationTokensArgs<ExtArgs>;
    touches?: boolean | Prisma.User$touchesArgs<ExtArgs>;
    adminOfCourses?: boolean | Prisma.User$adminOfCoursesArgs<ExtArgs>;
    teaching?: boolean | Prisma.User$teachingArgs<ExtArgs>;
    enrollments?: boolean | Prisma.User$enrollmentsArgs<ExtArgs>;
    lessonProgress?: boolean | Prisma.User$lessonProgressArgs<ExtArgs>;
    quizAttempts?: boolean | Prisma.User$quizAttemptsArgs<ExtArgs>;
    orders?: boolean | Prisma.User$ordersArgs<ExtArgs>;
    couponRedemptions?: boolean | Prisma.User$couponRedemptionsArgs<ExtArgs>;
    revenueShares?: boolean | Prisma.User$revenueSharesArgs<ExtArgs>;
    earnings?: boolean | Prisma.User$earningsArgs<ExtArgs>;
    payouts?: boolean | Prisma.User$payoutsArgs<ExtArgs>;
    reviews?: boolean | Prisma.User$reviewsArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.User$restoreRequestsArgs<ExtArgs>;
    contactMessages?: boolean | Prisma.User$contactMessagesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        avatar: Prisma.$MediaAssetPayload<ExtArgs> | null;
        firstTouch: Prisma.$AttributionTouchPayload<ExtArgs> | null;
        signupTouch: Prisma.$AttributionTouchPayload<ExtArgs> | null;
        sessions: Prisma.$AuthSessionPayload<ExtArgs>[];
        verificationTokens: Prisma.$VerificationTokenPayload<ExtArgs>[];
        touches: Prisma.$AttributionTouchPayload<ExtArgs>[];
        adminOfCourses: Prisma.$CoursePayload<ExtArgs>[];
        teaching: Prisma.$CourseTeacherPayload<ExtArgs>[];
        enrollments: Prisma.$EnrollmentPayload<ExtArgs>[];
        lessonProgress: Prisma.$LessonProgressPayload<ExtArgs>[];
        quizAttempts: Prisma.$QuizAttemptPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
        couponRedemptions: Prisma.$CouponRedemptionPayload<ExtArgs>[];
        revenueShares: Prisma.$CourseRevenueSharePayload<ExtArgs>[];
        earnings: Prisma.$TeacherEarningPayload<ExtArgs>[];
        payouts: Prisma.$TeacherPayoutPayload<ExtArgs>[];
        reviews: Prisma.$CourseReviewPayload<ExtArgs>[];
        restoreRequests: Prisma.$NodeRestoreRequestPayload<ExtArgs>[];
        contactMessages: Prisma.$ContactMessagePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        email: string;
        /**
         * lower(trim(email)); CHECK-enforced. Unique even across deactivated users.
         */
        emailNormalized: string;
        emailVerifiedAt: Date | null;
        /**
         * argon2id hash. NULL only while an admin-created account awaits first login
         * via a set-password link. Never logged (redacted by the audit trigger).
         */
        passwordHash: string | null;
        passwordChangedAt: Date | null;
        /**
         * T-01: forced change of a temporary password at first login.
         */
        mustChangePassword: boolean;
        tempPasswordExpiresAt: Date | null;
        fullName: string;
        /**
         * E.164 (+8801XXXXXXXXX). SMS is not in phase 1; kept for later.
         */
        phone: string | null;
        phoneVerifiedAt: Date | null;
        /**
         * = phone once verified, else NULL (trigger). Two people may type the same
         * unverified number; only one can verify it.
         */
        verifiedPhone: string | null;
        role: $Enums.UserRole;
        status: $Enums.UserStatus;
        statusReason: string | null;
        preferredLocale: $Enums.Locale;
        bio: string | null;
        /**
         * One-line teacher headline on the teachers directory and profile (Brief Q2, D-015).
         */
        headline: string | null;
        avatarMediaId: string | null;
        failedLoginCount: number;
        lockedUntil: Date | null;
        lastLoginAt: Date | null;
        /**
         * X-06: first visit that ever touched this browser, and the visit at signup.
         */
        firstTouchId: bigint | null;
        signupTouchId: bigint | null;
        createdById: string | null;
        lockVersion: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     *
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     *
     */
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     *
     */
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User model
     */
    readonly fields: UserFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    avatar<T extends Prisma.User$avatarArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$avatarArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    firstTouch<T extends Prisma.User$firstTouchArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$firstTouchArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    signupTouch<T extends Prisma.User$signupTouchArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$signupTouchArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    sessions<T extends Prisma.User$sessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuthSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    verificationTokens<T extends Prisma.User$verificationTokensArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$verificationTokensArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    touches<T extends Prisma.User$touchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$touchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    adminOfCourses<T extends Prisma.User$adminOfCoursesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$adminOfCoursesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teaching<T extends Prisma.User$teachingArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$teachingArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseTeacherPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    enrollments<T extends Prisma.User$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lessonProgress<T extends Prisma.User$lessonProgressArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$lessonProgressArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LessonProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quizAttempts<T extends Prisma.User$quizAttemptsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$quizAttemptsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.User$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    couponRedemptions<T extends Prisma.User$couponRedemptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$couponRedemptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CouponRedemptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    revenueShares<T extends Prisma.User$revenueSharesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$revenueSharesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    earnings<T extends Prisma.User$earningsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$earningsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payouts<T extends Prisma.User$payoutsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$payoutsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherPayoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reviews<T extends Prisma.User$reviewsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseReviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    restoreRequests<T extends Prisma.User$restoreRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$restoreRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NodeRestoreRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    contactMessages<T extends Prisma.User$contactMessagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$contactMessagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContactMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the User model
 */
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly emailNormalized: Prisma.FieldRef<"User", 'String'>;
    readonly emailVerifiedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly passwordHash: Prisma.FieldRef<"User", 'String'>;
    readonly passwordChangedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly mustChangePassword: Prisma.FieldRef<"User", 'Boolean'>;
    readonly tempPasswordExpiresAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly fullName: Prisma.FieldRef<"User", 'String'>;
    readonly phone: Prisma.FieldRef<"User", 'String'>;
    readonly phoneVerifiedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly verifiedPhone: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'UserRole'>;
    readonly status: Prisma.FieldRef<"User", 'UserStatus'>;
    readonly statusReason: Prisma.FieldRef<"User", 'String'>;
    readonly preferredLocale: Prisma.FieldRef<"User", 'Locale'>;
    readonly bio: Prisma.FieldRef<"User", 'String'>;
    readonly headline: Prisma.FieldRef<"User", 'String'>;
    readonly avatarMediaId: Prisma.FieldRef<"User", 'String'>;
    readonly failedLoginCount: Prisma.FieldRef<"User", 'Int'>;
    readonly lockedUntil: Prisma.FieldRef<"User", 'DateTime'>;
    readonly lastLoginAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly firstTouchId: Prisma.FieldRef<"User", 'BigInt'>;
    readonly signupTouchId: Prisma.FieldRef<"User", 'BigInt'>;
    readonly createdById: Prisma.FieldRef<"User", 'String'>;
    readonly lockVersion: Prisma.FieldRef<"User", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
/**
 * User findUnique
 */
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findUniqueOrThrow
 */
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findFirst
 */
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findFirstOrThrow
 */
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findMany
 */
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which Users to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User create
 */
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to create a User.
     */
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
/**
 * User createMany
 */
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User update
 */
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to update a User.
     */
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    /**
     * Choose, which User to update.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User updateMany
 */
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User upsert
 */
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: Prisma.UserWhereUniqueInput;
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
/**
 * User delete
 */
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter which User to delete.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User deleteMany
 */
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to delete.
     */
    limit?: number;
};
/**
 * User.avatar
 */
export type User$avatarArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    where?: Prisma.MediaAssetWhereInput;
};
/**
 * User.firstTouch
 */
export type User$firstTouchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttributionTouch
     */
    select?: Prisma.AttributionTouchSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AttributionTouch
     */
    omit?: Prisma.AttributionTouchOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AttributionTouchInclude<ExtArgs> | null;
    where?: Prisma.AttributionTouchWhereInput;
};
/**
 * User.signupTouch
 */
export type User$signupTouchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttributionTouch
     */
    select?: Prisma.AttributionTouchSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AttributionTouch
     */
    omit?: Prisma.AttributionTouchOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AttributionTouchInclude<ExtArgs> | null;
    where?: Prisma.AttributionTouchWhereInput;
};
/**
 * User.sessions
 */
export type User$sessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthSession
     */
    select?: Prisma.AuthSessionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AuthSession
     */
    omit?: Prisma.AuthSessionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AuthSessionInclude<ExtArgs> | null;
    where?: Prisma.AuthSessionWhereInput;
    orderBy?: Prisma.AuthSessionOrderByWithRelationInput | Prisma.AuthSessionOrderByWithRelationInput[];
    cursor?: Prisma.AuthSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuthSessionScalarFieldEnum | Prisma.AuthSessionScalarFieldEnum[];
};
/**
 * User.verificationTokens
 */
export type User$verificationTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: Prisma.VerificationTokenSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: Prisma.VerificationTokenOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VerificationTokenInclude<ExtArgs> | null;
    where?: Prisma.VerificationTokenWhereInput;
    orderBy?: Prisma.VerificationTokenOrderByWithRelationInput | Prisma.VerificationTokenOrderByWithRelationInput[];
    cursor?: Prisma.VerificationTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VerificationTokenScalarFieldEnum | Prisma.VerificationTokenScalarFieldEnum[];
};
/**
 * User.touches
 */
export type User$touchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttributionTouch
     */
    select?: Prisma.AttributionTouchSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AttributionTouch
     */
    omit?: Prisma.AttributionTouchOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AttributionTouchInclude<ExtArgs> | null;
    where?: Prisma.AttributionTouchWhereInput;
    orderBy?: Prisma.AttributionTouchOrderByWithRelationInput | Prisma.AttributionTouchOrderByWithRelationInput[];
    cursor?: Prisma.AttributionTouchWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttributionTouchScalarFieldEnum | Prisma.AttributionTouchScalarFieldEnum[];
};
/**
 * User.adminOfCourses
 */
export type User$adminOfCoursesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Course
     */
    select?: Prisma.CourseSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Course
     */
    omit?: Prisma.CourseOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseInclude<ExtArgs> | null;
    where?: Prisma.CourseWhereInput;
    orderBy?: Prisma.CourseOrderByWithRelationInput | Prisma.CourseOrderByWithRelationInput[];
    cursor?: Prisma.CourseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CourseScalarFieldEnum | Prisma.CourseScalarFieldEnum[];
};
/**
 * User.teaching
 */
export type User$teachingArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseTeacher
     */
    select?: Prisma.CourseTeacherSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseTeacher
     */
    omit?: Prisma.CourseTeacherOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseTeacherInclude<ExtArgs> | null;
    where?: Prisma.CourseTeacherWhereInput;
    orderBy?: Prisma.CourseTeacherOrderByWithRelationInput | Prisma.CourseTeacherOrderByWithRelationInput[];
    cursor?: Prisma.CourseTeacherWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CourseTeacherScalarFieldEnum | Prisma.CourseTeacherScalarFieldEnum[];
};
/**
 * User.enrollments
 */
export type User$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enrollment
     */
    select?: Prisma.EnrollmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Enrollment
     */
    omit?: Prisma.EnrollmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EnrollmentInclude<ExtArgs> | null;
    where?: Prisma.EnrollmentWhereInput;
    orderBy?: Prisma.EnrollmentOrderByWithRelationInput | Prisma.EnrollmentOrderByWithRelationInput[];
    cursor?: Prisma.EnrollmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EnrollmentScalarFieldEnum | Prisma.EnrollmentScalarFieldEnum[];
};
/**
 * User.lessonProgress
 */
export type User$lessonProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LessonProgress
     */
    select?: Prisma.LessonProgressSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LessonProgress
     */
    omit?: Prisma.LessonProgressOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LessonProgressInclude<ExtArgs> | null;
    where?: Prisma.LessonProgressWhereInput;
    orderBy?: Prisma.LessonProgressOrderByWithRelationInput | Prisma.LessonProgressOrderByWithRelationInput[];
    cursor?: Prisma.LessonProgressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LessonProgressScalarFieldEnum | Prisma.LessonProgressScalarFieldEnum[];
};
/**
 * User.quizAttempts
 */
export type User$quizAttemptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    where?: Prisma.QuizAttemptWhereInput;
    orderBy?: Prisma.QuizAttemptOrderByWithRelationInput | Prisma.QuizAttemptOrderByWithRelationInput[];
    cursor?: Prisma.QuizAttemptWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuizAttemptScalarFieldEnum | Prisma.QuizAttemptScalarFieldEnum[];
};
/**
 * User.orders
 */
export type User$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: Prisma.OrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Order
     */
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
/**
 * User.couponRedemptions
 */
export type User$couponRedemptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CouponRedemption
     */
    select?: Prisma.CouponRedemptionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CouponRedemption
     */
    omit?: Prisma.CouponRedemptionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CouponRedemptionInclude<ExtArgs> | null;
    where?: Prisma.CouponRedemptionWhereInput;
    orderBy?: Prisma.CouponRedemptionOrderByWithRelationInput | Prisma.CouponRedemptionOrderByWithRelationInput[];
    cursor?: Prisma.CouponRedemptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CouponRedemptionScalarFieldEnum | Prisma.CouponRedemptionScalarFieldEnum[];
};
/**
 * User.revenueShares
 */
export type User$revenueSharesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseRevenueShare
     */
    select?: Prisma.CourseRevenueShareSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseRevenueShare
     */
    omit?: Prisma.CourseRevenueShareOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseRevenueShareInclude<ExtArgs> | null;
    where?: Prisma.CourseRevenueShareWhereInput;
    orderBy?: Prisma.CourseRevenueShareOrderByWithRelationInput | Prisma.CourseRevenueShareOrderByWithRelationInput[];
    cursor?: Prisma.CourseRevenueShareWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CourseRevenueShareScalarFieldEnum | Prisma.CourseRevenueShareScalarFieldEnum[];
};
/**
 * User.earnings
 */
export type User$earningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherEarning
     */
    select?: Prisma.TeacherEarningSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TeacherEarning
     */
    omit?: Prisma.TeacherEarningOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeacherEarningInclude<ExtArgs> | null;
    where?: Prisma.TeacherEarningWhereInput;
    orderBy?: Prisma.TeacherEarningOrderByWithRelationInput | Prisma.TeacherEarningOrderByWithRelationInput[];
    cursor?: Prisma.TeacherEarningWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeacherEarningScalarFieldEnum | Prisma.TeacherEarningScalarFieldEnum[];
};
/**
 * User.payouts
 */
export type User$payoutsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherPayout
     */
    select?: Prisma.TeacherPayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TeacherPayout
     */
    omit?: Prisma.TeacherPayoutOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeacherPayoutInclude<ExtArgs> | null;
    where?: Prisma.TeacherPayoutWhereInput;
    orderBy?: Prisma.TeacherPayoutOrderByWithRelationInput | Prisma.TeacherPayoutOrderByWithRelationInput[];
    cursor?: Prisma.TeacherPayoutWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeacherPayoutScalarFieldEnum | Prisma.TeacherPayoutScalarFieldEnum[];
};
/**
 * User.reviews
 */
export type User$reviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseReview
     */
    select?: Prisma.CourseReviewSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseReview
     */
    omit?: Prisma.CourseReviewOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseReviewInclude<ExtArgs> | null;
    where?: Prisma.CourseReviewWhereInput;
    orderBy?: Prisma.CourseReviewOrderByWithRelationInput | Prisma.CourseReviewOrderByWithRelationInput[];
    cursor?: Prisma.CourseReviewWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CourseReviewScalarFieldEnum | Prisma.CourseReviewScalarFieldEnum[];
};
/**
 * User.restoreRequests
 */
export type User$restoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NodeRestoreRequest
     */
    select?: Prisma.NodeRestoreRequestSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NodeRestoreRequest
     */
    omit?: Prisma.NodeRestoreRequestOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NodeRestoreRequestInclude<ExtArgs> | null;
    where?: Prisma.NodeRestoreRequestWhereInput;
    orderBy?: Prisma.NodeRestoreRequestOrderByWithRelationInput | Prisma.NodeRestoreRequestOrderByWithRelationInput[];
    cursor?: Prisma.NodeRestoreRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NodeRestoreRequestScalarFieldEnum | Prisma.NodeRestoreRequestScalarFieldEnum[];
};
/**
 * User.contactMessages
 */
export type User$contactMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContactMessage
     */
    select?: Prisma.ContactMessageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContactMessage
     */
    omit?: Prisma.ContactMessageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContactMessageInclude<ExtArgs> | null;
    where?: Prisma.ContactMessageWhereInput;
    orderBy?: Prisma.ContactMessageOrderByWithRelationInput | Prisma.ContactMessageOrderByWithRelationInput[];
    cursor?: Prisma.ContactMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContactMessageScalarFieldEnum | Prisma.ContactMessageScalarFieldEnum[];
};
/**
 * User without action
 */
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
};
