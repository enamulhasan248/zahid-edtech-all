import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model Course
 *
 */
export type CourseModel = runtime.Types.Result.DefaultSelection<Prisma.$CoursePayload>;
export type AggregateCourse = {
    _count: CourseCountAggregateOutputType | null;
    _avg: CourseAvgAggregateOutputType | null;
    _sum: CourseSumAggregateOutputType | null;
    _min: CourseMinAggregateOutputType | null;
    _max: CourseMaxAggregateOutputType | null;
};
export type CourseAvgAggregateOutputType = {
    price: runtime.Decimal | null;
    lockVersion: number | null;
};
export type CourseSumAggregateOutputType = {
    price: runtime.Decimal | null;
    lockVersion: number | null;
};
export type CourseMinAggregateOutputType = {
    id: string | null;
    slug: string | null;
    title: string | null;
    subtitle: string | null;
    language: $Enums.Locale | null;
    thumbnailMediaId: string | null;
    price: runtime.Decimal | null;
    currency: string | null;
    status: $Enums.CourseStatus | null;
    courseAdminId: string | null;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteReason: string | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CourseMaxAggregateOutputType = {
    id: string | null;
    slug: string | null;
    title: string | null;
    subtitle: string | null;
    language: $Enums.Locale | null;
    thumbnailMediaId: string | null;
    price: runtime.Decimal | null;
    currency: string | null;
    status: $Enums.CourseStatus | null;
    courseAdminId: string | null;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteReason: string | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CourseCountAggregateOutputType = {
    id: number;
    slug: number;
    title: number;
    subtitle: number;
    overview: number;
    language: number;
    thumbnailMediaId: number;
    price: number;
    currency: number;
    status: number;
    courseAdminId: number;
    publishedAt: number;
    firstPublishedAt: number;
    createdById: number;
    deletedAt: number;
    deletedById: number;
    deleteReason: number;
    lockVersion: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CourseAvgAggregateInputType = {
    price?: true;
    lockVersion?: true;
};
export type CourseSumAggregateInputType = {
    price?: true;
    lockVersion?: true;
};
export type CourseMinAggregateInputType = {
    id?: true;
    slug?: true;
    title?: true;
    subtitle?: true;
    language?: true;
    thumbnailMediaId?: true;
    price?: true;
    currency?: true;
    status?: true;
    courseAdminId?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteReason?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CourseMaxAggregateInputType = {
    id?: true;
    slug?: true;
    title?: true;
    subtitle?: true;
    language?: true;
    thumbnailMediaId?: true;
    price?: true;
    currency?: true;
    status?: true;
    courseAdminId?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteReason?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CourseCountAggregateInputType = {
    id?: true;
    slug?: true;
    title?: true;
    subtitle?: true;
    overview?: true;
    language?: true;
    thumbnailMediaId?: true;
    price?: true;
    currency?: true;
    status?: true;
    courseAdminId?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteReason?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CourseAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Course to aggregate.
     */
    where?: Prisma.CourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Courses to fetch.
     */
    orderBy?: Prisma.CourseOrderByWithRelationInput | Prisma.CourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Courses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Courses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Courses
    **/
    _count?: true | CourseCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CourseAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CourseSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CourseMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CourseMaxAggregateInputType;
};
export type GetCourseAggregateType<T extends CourseAggregateArgs> = {
    [P in keyof T & keyof AggregateCourse]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCourse[P]> : Prisma.GetScalarType<T[P], AggregateCourse[P]>;
};
export type CourseGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseWhereInput;
    orderBy?: Prisma.CourseOrderByWithAggregationInput | Prisma.CourseOrderByWithAggregationInput[];
    by: Prisma.CourseScalarFieldEnum[] | Prisma.CourseScalarFieldEnum;
    having?: Prisma.CourseScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CourseCountAggregateInputType | true;
    _avg?: CourseAvgAggregateInputType;
    _sum?: CourseSumAggregateInputType;
    _min?: CourseMinAggregateInputType;
    _max?: CourseMaxAggregateInputType;
};
export type CourseGroupByOutputType = {
    id: string;
    slug: string;
    title: string;
    subtitle: string | null;
    overview: runtime.JsonValue | null;
    language: $Enums.Locale;
    thumbnailMediaId: string | null;
    price: runtime.Decimal;
    currency: string;
    status: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteReason: string | null;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
    _count: CourseCountAggregateOutputType | null;
    _avg: CourseAvgAggregateOutputType | null;
    _sum: CourseSumAggregateOutputType | null;
    _min: CourseMinAggregateOutputType | null;
    _max: CourseMaxAggregateOutputType | null;
};
export type GetCourseGroupByPayload<T extends CourseGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CourseGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CourseGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CourseGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CourseGroupByOutputType[P]>;
}>>;
export type CourseWhereInput = {
    AND?: Prisma.CourseWhereInput | Prisma.CourseWhereInput[];
    OR?: Prisma.CourseWhereInput[];
    NOT?: Prisma.CourseWhereInput | Prisma.CourseWhereInput[];
    id?: Prisma.StringFilter<"Course"> | string;
    slug?: Prisma.StringFilter<"Course"> | string;
    title?: Prisma.StringFilter<"Course"> | string;
    subtitle?: Prisma.StringNullableFilter<"Course"> | string | null;
    overview?: Prisma.JsonNullableFilter<"Course">;
    language?: Prisma.EnumLocaleFilter<"Course"> | $Enums.Locale;
    thumbnailMediaId?: Prisma.StringNullableFilter<"Course"> | string | null;
    price?: Prisma.DecimalFilter<"Course"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Course"> | string;
    status?: Prisma.EnumCourseStatusFilter<"Course"> | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFilter<"Course"> | string;
    publishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    createdById?: Prisma.StringFilter<"Course"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Course"> | string | null;
    deleteReason?: Prisma.StringNullableFilter<"Course"> | string | null;
    lockVersion?: Prisma.IntFilter<"Course"> | number;
    createdAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
    courseAdmin?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    thumbnail?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    slugRedirects?: Prisma.CourseSlugRedirectListRelationFilter;
    teachers?: Prisma.CourseTeacherListRelationFilter;
    nodes?: Prisma.ContentNodeListRelationFilter;
    revisions?: Prisma.ContentRevisionListRelationFilter;
    mediaAssets?: Prisma.MediaAssetListRelationFilter;
    quizzes?: Prisma.QuizListRelationFilter;
    quizAttempts?: Prisma.QuizAttemptListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    lessonProgress?: Prisma.LessonProgressListRelationFilter;
    coupons?: Prisma.CouponListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
    revenueShares?: Prisma.CourseRevenueShareListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseListRelationFilter;
    reviews?: Prisma.CourseReviewListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
};
export type CourseOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    subtitle?: Prisma.SortOrderInput | Prisma.SortOrder;
    overview?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrder;
    thumbnailMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    courseAdminId?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deleteReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    courseAdmin?: Prisma.UserOrderByWithRelationInput;
    thumbnail?: Prisma.MediaAssetOrderByWithRelationInput;
    slugRedirects?: Prisma.CourseSlugRedirectOrderByRelationAggregateInput;
    teachers?: Prisma.CourseTeacherOrderByRelationAggregateInput;
    nodes?: Prisma.ContentNodeOrderByRelationAggregateInput;
    revisions?: Prisma.ContentRevisionOrderByRelationAggregateInput;
    mediaAssets?: Prisma.MediaAssetOrderByRelationAggregateInput;
    quizzes?: Prisma.QuizOrderByRelationAggregateInput;
    quizAttempts?: Prisma.QuizAttemptOrderByRelationAggregateInput;
    enrollments?: Prisma.EnrollmentOrderByRelationAggregateInput;
    lessonProgress?: Prisma.LessonProgressOrderByRelationAggregateInput;
    coupons?: Prisma.CouponOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
    revenueShares?: Prisma.CourseRevenueShareOrderByRelationAggregateInput;
    earnings?: Prisma.TeacherEarningOrderByRelationAggregateInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseOrderByRelationAggregateInput;
    reviews?: Prisma.CourseReviewOrderByRelationAggregateInput;
    restoreRequests?: Prisma.NodeRestoreRequestOrderByRelationAggregateInput;
    _relevance?: Prisma.CourseOrderByRelevanceInput;
};
export type CourseWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    slug?: string;
    AND?: Prisma.CourseWhereInput | Prisma.CourseWhereInput[];
    OR?: Prisma.CourseWhereInput[];
    NOT?: Prisma.CourseWhereInput | Prisma.CourseWhereInput[];
    title?: Prisma.StringFilter<"Course"> | string;
    subtitle?: Prisma.StringNullableFilter<"Course"> | string | null;
    overview?: Prisma.JsonNullableFilter<"Course">;
    language?: Prisma.EnumLocaleFilter<"Course"> | $Enums.Locale;
    thumbnailMediaId?: Prisma.StringNullableFilter<"Course"> | string | null;
    price?: Prisma.DecimalFilter<"Course"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Course"> | string;
    status?: Prisma.EnumCourseStatusFilter<"Course"> | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFilter<"Course"> | string;
    publishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    createdById?: Prisma.StringFilter<"Course"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Course"> | string | null;
    deleteReason?: Prisma.StringNullableFilter<"Course"> | string | null;
    lockVersion?: Prisma.IntFilter<"Course"> | number;
    createdAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
    courseAdmin?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    thumbnail?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    slugRedirects?: Prisma.CourseSlugRedirectListRelationFilter;
    teachers?: Prisma.CourseTeacherListRelationFilter;
    nodes?: Prisma.ContentNodeListRelationFilter;
    revisions?: Prisma.ContentRevisionListRelationFilter;
    mediaAssets?: Prisma.MediaAssetListRelationFilter;
    quizzes?: Prisma.QuizListRelationFilter;
    quizAttempts?: Prisma.QuizAttemptListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    lessonProgress?: Prisma.LessonProgressListRelationFilter;
    coupons?: Prisma.CouponListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
    revenueShares?: Prisma.CourseRevenueShareListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseListRelationFilter;
    reviews?: Prisma.CourseReviewListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
}, "id" | "slug">;
export type CourseOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    subtitle?: Prisma.SortOrderInput | Prisma.SortOrder;
    overview?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrder;
    thumbnailMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    courseAdminId?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deleteReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CourseCountOrderByAggregateInput;
    _avg?: Prisma.CourseAvgOrderByAggregateInput;
    _max?: Prisma.CourseMaxOrderByAggregateInput;
    _min?: Prisma.CourseMinOrderByAggregateInput;
    _sum?: Prisma.CourseSumOrderByAggregateInput;
};
export type CourseScalarWhereWithAggregatesInput = {
    AND?: Prisma.CourseScalarWhereWithAggregatesInput | Prisma.CourseScalarWhereWithAggregatesInput[];
    OR?: Prisma.CourseScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CourseScalarWhereWithAggregatesInput | Prisma.CourseScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    subtitle?: Prisma.StringNullableWithAggregatesFilter<"Course"> | string | null;
    overview?: Prisma.JsonNullableWithAggregatesFilter<"Course">;
    language?: Prisma.EnumLocaleWithAggregatesFilter<"Course"> | $Enums.Locale;
    thumbnailMediaId?: Prisma.StringNullableWithAggregatesFilter<"Course"> | string | null;
    price?: Prisma.DecimalWithAggregatesFilter<"Course"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    status?: Prisma.EnumCourseStatusWithAggregatesFilter<"Course"> | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    publishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Course"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Course"> | Date | string | null;
    createdById?: Prisma.StringWithAggregatesFilter<"Course"> | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Course"> | Date | string | null;
    deletedById?: Prisma.StringNullableWithAggregatesFilter<"Course"> | string | null;
    deleteReason?: Prisma.StringNullableWithAggregatesFilter<"Course"> | string | null;
    lockVersion?: Prisma.IntWithAggregatesFilter<"Course"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Course"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Course"> | Date | string;
};
export type CourseCreateInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateManyInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseListRelationFilter = {
    every?: Prisma.CourseWhereInput;
    some?: Prisma.CourseWhereInput;
    none?: Prisma.CourseWhereInput;
};
export type CourseOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CourseOrderByRelevanceInput = {
    fields: Prisma.CourseOrderByRelevanceFieldEnum | Prisma.CourseOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type CourseCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    subtitle?: Prisma.SortOrder;
    overview?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    thumbnailMediaId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    courseAdminId?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteReason?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type CourseMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    subtitle?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    thumbnailMediaId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    courseAdminId?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteReason?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    subtitle?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    thumbnailMediaId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    courseAdminId?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteReason?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type CourseScalarRelationFilter = {
    is?: Prisma.CourseWhereInput;
    isNot?: Prisma.CourseWhereInput;
};
export type CourseNullableScalarRelationFilter = {
    is?: Prisma.CourseWhereInput | null;
    isNot?: Prisma.CourseWhereInput | null;
};
export type CourseCreateNestedManyWithoutCourseAdminInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput> | Prisma.CourseCreateWithoutCourseAdminInput[] | Prisma.CourseUncheckedCreateWithoutCourseAdminInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCourseAdminInput | Prisma.CourseCreateOrConnectWithoutCourseAdminInput[];
    createMany?: Prisma.CourseCreateManyCourseAdminInputEnvelope;
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
};
export type CourseUncheckedCreateNestedManyWithoutCourseAdminInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput> | Prisma.CourseCreateWithoutCourseAdminInput[] | Prisma.CourseUncheckedCreateWithoutCourseAdminInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCourseAdminInput | Prisma.CourseCreateOrConnectWithoutCourseAdminInput[];
    createMany?: Prisma.CourseCreateManyCourseAdminInputEnvelope;
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
};
export type CourseUpdateManyWithoutCourseAdminNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput> | Prisma.CourseCreateWithoutCourseAdminInput[] | Prisma.CourseUncheckedCreateWithoutCourseAdminInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCourseAdminInput | Prisma.CourseCreateOrConnectWithoutCourseAdminInput[];
    upsert?: Prisma.CourseUpsertWithWhereUniqueWithoutCourseAdminInput | Prisma.CourseUpsertWithWhereUniqueWithoutCourseAdminInput[];
    createMany?: Prisma.CourseCreateManyCourseAdminInputEnvelope;
    set?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    disconnect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    delete?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    update?: Prisma.CourseUpdateWithWhereUniqueWithoutCourseAdminInput | Prisma.CourseUpdateWithWhereUniqueWithoutCourseAdminInput[];
    updateMany?: Prisma.CourseUpdateManyWithWhereWithoutCourseAdminInput | Prisma.CourseUpdateManyWithWhereWithoutCourseAdminInput[];
    deleteMany?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
};
export type CourseUncheckedUpdateManyWithoutCourseAdminNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput> | Prisma.CourseCreateWithoutCourseAdminInput[] | Prisma.CourseUncheckedCreateWithoutCourseAdminInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCourseAdminInput | Prisma.CourseCreateOrConnectWithoutCourseAdminInput[];
    upsert?: Prisma.CourseUpsertWithWhereUniqueWithoutCourseAdminInput | Prisma.CourseUpsertWithWhereUniqueWithoutCourseAdminInput[];
    createMany?: Prisma.CourseCreateManyCourseAdminInputEnvelope;
    set?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    disconnect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    delete?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    update?: Prisma.CourseUpdateWithWhereUniqueWithoutCourseAdminInput | Prisma.CourseUpdateWithWhereUniqueWithoutCourseAdminInput[];
    updateMany?: Prisma.CourseUpdateManyWithWhereWithoutCourseAdminInput | Prisma.CourseUpdateManyWithWhereWithoutCourseAdminInput[];
    deleteMany?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type EnumCourseStatusFieldUpdateOperationsInput = {
    set?: $Enums.CourseStatus;
};
export type CourseCreateNestedOneWithoutSlugRedirectsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutSlugRedirectsInput, Prisma.CourseUncheckedCreateWithoutSlugRedirectsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutSlugRedirectsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutSlugRedirectsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutSlugRedirectsInput, Prisma.CourseUncheckedCreateWithoutSlugRedirectsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutSlugRedirectsInput;
    upsert?: Prisma.CourseUpsertWithoutSlugRedirectsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutSlugRedirectsInput, Prisma.CourseUpdateWithoutSlugRedirectsInput>, Prisma.CourseUncheckedUpdateWithoutSlugRedirectsInput>;
};
export type CourseCreateNestedOneWithoutTeachersInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutTeachersInput, Prisma.CourseUncheckedCreateWithoutTeachersInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutTeachersInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutTeachersNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutTeachersInput, Prisma.CourseUncheckedCreateWithoutTeachersInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutTeachersInput;
    upsert?: Prisma.CourseUpsertWithoutTeachersInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutTeachersInput, Prisma.CourseUpdateWithoutTeachersInput>, Prisma.CourseUncheckedUpdateWithoutTeachersInput>;
};
export type CourseCreateNestedOneWithoutNodesInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutNodesInput, Prisma.CourseUncheckedCreateWithoutNodesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutNodesInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutNodesNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutNodesInput, Prisma.CourseUncheckedCreateWithoutNodesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutNodesInput;
    upsert?: Prisma.CourseUpsertWithoutNodesInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutNodesInput, Prisma.CourseUpdateWithoutNodesInput>, Prisma.CourseUncheckedUpdateWithoutNodesInput>;
};
export type CourseCreateNestedOneWithoutRevisionsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRevisionsInput, Prisma.CourseUncheckedCreateWithoutRevisionsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRevisionsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutRevisionsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRevisionsInput, Prisma.CourseUncheckedCreateWithoutRevisionsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRevisionsInput;
    upsert?: Prisma.CourseUpsertWithoutRevisionsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutRevisionsInput, Prisma.CourseUpdateWithoutRevisionsInput>, Prisma.CourseUncheckedUpdateWithoutRevisionsInput>;
};
export type CourseCreateNestedOneWithoutMediaAssetsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutMediaAssetsInput, Prisma.CourseUncheckedCreateWithoutMediaAssetsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutMediaAssetsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseCreateNestedManyWithoutThumbnailInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput> | Prisma.CourseCreateWithoutThumbnailInput[] | Prisma.CourseUncheckedCreateWithoutThumbnailInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutThumbnailInput | Prisma.CourseCreateOrConnectWithoutThumbnailInput[];
    createMany?: Prisma.CourseCreateManyThumbnailInputEnvelope;
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
};
export type CourseUncheckedCreateNestedManyWithoutThumbnailInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput> | Prisma.CourseCreateWithoutThumbnailInput[] | Prisma.CourseUncheckedCreateWithoutThumbnailInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutThumbnailInput | Prisma.CourseCreateOrConnectWithoutThumbnailInput[];
    createMany?: Prisma.CourseCreateManyThumbnailInputEnvelope;
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
};
export type CourseUpdateOneWithoutMediaAssetsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutMediaAssetsInput, Prisma.CourseUncheckedCreateWithoutMediaAssetsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutMediaAssetsInput;
    upsert?: Prisma.CourseUpsertWithoutMediaAssetsInput;
    disconnect?: Prisma.CourseWhereInput | boolean;
    delete?: Prisma.CourseWhereInput | boolean;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutMediaAssetsInput, Prisma.CourseUpdateWithoutMediaAssetsInput>, Prisma.CourseUncheckedUpdateWithoutMediaAssetsInput>;
};
export type CourseUpdateManyWithoutThumbnailNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput> | Prisma.CourseCreateWithoutThumbnailInput[] | Prisma.CourseUncheckedCreateWithoutThumbnailInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutThumbnailInput | Prisma.CourseCreateOrConnectWithoutThumbnailInput[];
    upsert?: Prisma.CourseUpsertWithWhereUniqueWithoutThumbnailInput | Prisma.CourseUpsertWithWhereUniqueWithoutThumbnailInput[];
    createMany?: Prisma.CourseCreateManyThumbnailInputEnvelope;
    set?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    disconnect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    delete?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    update?: Prisma.CourseUpdateWithWhereUniqueWithoutThumbnailInput | Prisma.CourseUpdateWithWhereUniqueWithoutThumbnailInput[];
    updateMany?: Prisma.CourseUpdateManyWithWhereWithoutThumbnailInput | Prisma.CourseUpdateManyWithWhereWithoutThumbnailInput[];
    deleteMany?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
};
export type CourseUncheckedUpdateManyWithoutThumbnailNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput> | Prisma.CourseCreateWithoutThumbnailInput[] | Prisma.CourseUncheckedCreateWithoutThumbnailInput[];
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutThumbnailInput | Prisma.CourseCreateOrConnectWithoutThumbnailInput[];
    upsert?: Prisma.CourseUpsertWithWhereUniqueWithoutThumbnailInput | Prisma.CourseUpsertWithWhereUniqueWithoutThumbnailInput[];
    createMany?: Prisma.CourseCreateManyThumbnailInputEnvelope;
    set?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    disconnect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    delete?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    connect?: Prisma.CourseWhereUniqueInput | Prisma.CourseWhereUniqueInput[];
    update?: Prisma.CourseUpdateWithWhereUniqueWithoutThumbnailInput | Prisma.CourseUpdateWithWhereUniqueWithoutThumbnailInput[];
    updateMany?: Prisma.CourseUpdateManyWithWhereWithoutThumbnailInput | Prisma.CourseUpdateManyWithWhereWithoutThumbnailInput[];
    deleteMany?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
};
export type CourseCreateNestedOneWithoutQuizzesInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutQuizzesInput, Prisma.CourseUncheckedCreateWithoutQuizzesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutQuizzesInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutQuizzesNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutQuizzesInput, Prisma.CourseUncheckedCreateWithoutQuizzesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutQuizzesInput;
    upsert?: Prisma.CourseUpsertWithoutQuizzesInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutQuizzesInput, Prisma.CourseUpdateWithoutQuizzesInput>, Prisma.CourseUncheckedUpdateWithoutQuizzesInput>;
};
export type CourseCreateNestedOneWithoutQuizAttemptsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutQuizAttemptsInput, Prisma.CourseUncheckedCreateWithoutQuizAttemptsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutQuizAttemptsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutQuizAttemptsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutQuizAttemptsInput, Prisma.CourseUncheckedCreateWithoutQuizAttemptsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutQuizAttemptsInput;
    upsert?: Prisma.CourseUpsertWithoutQuizAttemptsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutQuizAttemptsInput, Prisma.CourseUpdateWithoutQuizAttemptsInput>, Prisma.CourseUncheckedUpdateWithoutQuizAttemptsInput>;
};
export type CourseCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutEnrollmentsInput, Prisma.CourseUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutEnrollmentsInput, Prisma.CourseUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.CourseUpsertWithoutEnrollmentsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.CourseUpdateWithoutEnrollmentsInput>, Prisma.CourseUncheckedUpdateWithoutEnrollmentsInput>;
};
export type CourseCreateNestedOneWithoutLessonProgressInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutLessonProgressInput, Prisma.CourseUncheckedCreateWithoutLessonProgressInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutLessonProgressInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutLessonProgressNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutLessonProgressInput, Prisma.CourseUncheckedCreateWithoutLessonProgressInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutLessonProgressInput;
    upsert?: Prisma.CourseUpsertWithoutLessonProgressInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutLessonProgressInput, Prisma.CourseUpdateWithoutLessonProgressInput>, Prisma.CourseUncheckedUpdateWithoutLessonProgressInput>;
};
export type CourseCreateNestedOneWithoutCouponsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCouponsInput, Prisma.CourseUncheckedCreateWithoutCouponsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCouponsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneWithoutCouponsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutCouponsInput, Prisma.CourseUncheckedCreateWithoutCouponsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutCouponsInput;
    upsert?: Prisma.CourseUpsertWithoutCouponsInput;
    disconnect?: Prisma.CourseWhereInput | boolean;
    delete?: Prisma.CourseWhereInput | boolean;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutCouponsInput, Prisma.CourseUpdateWithoutCouponsInput>, Prisma.CourseUncheckedUpdateWithoutCouponsInput>;
};
export type CourseCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutOrdersInput, Prisma.CourseUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutOrdersInput, Prisma.CourseUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.CourseUpsertWithoutOrdersInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutOrdersInput, Prisma.CourseUpdateWithoutOrdersInput>, Prisma.CourseUncheckedUpdateWithoutOrdersInput>;
};
export type CourseCreateNestedOneWithoutRevenueSharesInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRevenueSharesInput, Prisma.CourseUncheckedCreateWithoutRevenueSharesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRevenueSharesInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutRevenueSharesNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRevenueSharesInput, Prisma.CourseUncheckedCreateWithoutRevenueSharesInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRevenueSharesInput;
    upsert?: Prisma.CourseUpsertWithoutRevenueSharesInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutRevenueSharesInput, Prisma.CourseUpdateWithoutRevenueSharesInput>, Prisma.CourseUncheckedUpdateWithoutRevenueSharesInput>;
};
export type CourseCreateNestedOneWithoutEarningsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutEarningsInput, Prisma.CourseUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutEarningsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutEarningsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutEarningsInput, Prisma.CourseUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutEarningsInput;
    upsert?: Prisma.CourseUpsertWithoutEarningsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutEarningsInput, Prisma.CourseUpdateWithoutEarningsInput>, Prisma.CourseUncheckedUpdateWithoutEarningsInput>;
};
export type CourseCreateNestedOneWithoutDailyAnalyticsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedCreateWithoutDailyAnalyticsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutDailyAnalyticsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutDailyAnalyticsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedCreateWithoutDailyAnalyticsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutDailyAnalyticsInput;
    upsert?: Prisma.CourseUpsertWithoutDailyAnalyticsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutDailyAnalyticsInput, Prisma.CourseUpdateWithoutDailyAnalyticsInput>, Prisma.CourseUncheckedUpdateWithoutDailyAnalyticsInput>;
};
export type CourseCreateNestedOneWithoutReviewsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutReviewsInput, Prisma.CourseUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutReviewsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutReviewsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutReviewsInput, Prisma.CourseUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutReviewsInput;
    upsert?: Prisma.CourseUpsertWithoutReviewsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutReviewsInput, Prisma.CourseUpdateWithoutReviewsInput>, Prisma.CourseUncheckedUpdateWithoutReviewsInput>;
};
export type CourseCreateNestedOneWithoutRestoreRequestsInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRestoreRequestsInput, Prisma.CourseUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRestoreRequestsInput;
    connect?: Prisma.CourseWhereUniqueInput;
};
export type CourseUpdateOneRequiredWithoutRestoreRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.CourseCreateWithoutRestoreRequestsInput, Prisma.CourseUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.CourseCreateOrConnectWithoutRestoreRequestsInput;
    upsert?: Prisma.CourseUpsertWithoutRestoreRequestsInput;
    connect?: Prisma.CourseWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CourseUpdateToOneWithWhereWithoutRestoreRequestsInput, Prisma.CourseUpdateWithoutRestoreRequestsInput>, Prisma.CourseUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type CourseCreateWithoutCourseAdminInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutCourseAdminInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutCourseAdminInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput>;
};
export type CourseCreateManyCourseAdminInputEnvelope = {
    data: Prisma.CourseCreateManyCourseAdminInput | Prisma.CourseCreateManyCourseAdminInput[];
    skipDuplicates?: boolean;
};
export type CourseUpsertWithWhereUniqueWithoutCourseAdminInput = {
    where: Prisma.CourseWhereUniqueInput;
    update: Prisma.XOR<Prisma.CourseUpdateWithoutCourseAdminInput, Prisma.CourseUncheckedUpdateWithoutCourseAdminInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutCourseAdminInput, Prisma.CourseUncheckedCreateWithoutCourseAdminInput>;
};
export type CourseUpdateWithWhereUniqueWithoutCourseAdminInput = {
    where: Prisma.CourseWhereUniqueInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutCourseAdminInput, Prisma.CourseUncheckedUpdateWithoutCourseAdminInput>;
};
export type CourseUpdateManyWithWhereWithoutCourseAdminInput = {
    where: Prisma.CourseScalarWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateManyMutationInput, Prisma.CourseUncheckedUpdateManyWithoutCourseAdminInput>;
};
export type CourseScalarWhereInput = {
    AND?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
    OR?: Prisma.CourseScalarWhereInput[];
    NOT?: Prisma.CourseScalarWhereInput | Prisma.CourseScalarWhereInput[];
    id?: Prisma.StringFilter<"Course"> | string;
    slug?: Prisma.StringFilter<"Course"> | string;
    title?: Prisma.StringFilter<"Course"> | string;
    subtitle?: Prisma.StringNullableFilter<"Course"> | string | null;
    overview?: Prisma.JsonNullableFilter<"Course">;
    language?: Prisma.EnumLocaleFilter<"Course"> | $Enums.Locale;
    thumbnailMediaId?: Prisma.StringNullableFilter<"Course"> | string | null;
    price?: Prisma.DecimalFilter<"Course"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Course"> | string;
    status?: Prisma.EnumCourseStatusFilter<"Course"> | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFilter<"Course"> | string;
    publishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    createdById?: Prisma.StringFilter<"Course"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Course"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Course"> | string | null;
    deleteReason?: Prisma.StringNullableFilter<"Course"> | string | null;
    lockVersion?: Prisma.IntFilter<"Course"> | number;
    createdAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Course"> | Date | string;
};
export type CourseCreateWithoutSlugRedirectsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutSlugRedirectsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutSlugRedirectsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutSlugRedirectsInput, Prisma.CourseUncheckedCreateWithoutSlugRedirectsInput>;
};
export type CourseUpsertWithoutSlugRedirectsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutSlugRedirectsInput, Prisma.CourseUncheckedUpdateWithoutSlugRedirectsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutSlugRedirectsInput, Prisma.CourseUncheckedCreateWithoutSlugRedirectsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutSlugRedirectsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutSlugRedirectsInput, Prisma.CourseUncheckedUpdateWithoutSlugRedirectsInput>;
};
export type CourseUpdateWithoutSlugRedirectsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutSlugRedirectsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutTeachersInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutTeachersInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutTeachersInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutTeachersInput, Prisma.CourseUncheckedCreateWithoutTeachersInput>;
};
export type CourseUpsertWithoutTeachersInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutTeachersInput, Prisma.CourseUncheckedUpdateWithoutTeachersInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutTeachersInput, Prisma.CourseUncheckedCreateWithoutTeachersInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutTeachersInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutTeachersInput, Prisma.CourseUncheckedUpdateWithoutTeachersInput>;
};
export type CourseUpdateWithoutTeachersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutTeachersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutNodesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutNodesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutNodesInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutNodesInput, Prisma.CourseUncheckedCreateWithoutNodesInput>;
};
export type CourseUpsertWithoutNodesInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutNodesInput, Prisma.CourseUncheckedUpdateWithoutNodesInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutNodesInput, Prisma.CourseUncheckedCreateWithoutNodesInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutNodesInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutNodesInput, Prisma.CourseUncheckedUpdateWithoutNodesInput>;
};
export type CourseUpdateWithoutNodesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutNodesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutRevisionsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutRevisionsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutRevisionsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRevisionsInput, Prisma.CourseUncheckedCreateWithoutRevisionsInput>;
};
export type CourseUpsertWithoutRevisionsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutRevisionsInput, Prisma.CourseUncheckedUpdateWithoutRevisionsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRevisionsInput, Prisma.CourseUncheckedCreateWithoutRevisionsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutRevisionsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutRevisionsInput, Prisma.CourseUncheckedUpdateWithoutRevisionsInput>;
};
export type CourseUpdateWithoutRevisionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutRevisionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutMediaAssetsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutMediaAssetsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutMediaAssetsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutMediaAssetsInput, Prisma.CourseUncheckedCreateWithoutMediaAssetsInput>;
};
export type CourseCreateWithoutThumbnailInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutThumbnailInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutThumbnailInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput>;
};
export type CourseCreateManyThumbnailInputEnvelope = {
    data: Prisma.CourseCreateManyThumbnailInput | Prisma.CourseCreateManyThumbnailInput[];
    skipDuplicates?: boolean;
};
export type CourseUpsertWithoutMediaAssetsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutMediaAssetsInput, Prisma.CourseUncheckedUpdateWithoutMediaAssetsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutMediaAssetsInput, Prisma.CourseUncheckedCreateWithoutMediaAssetsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutMediaAssetsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutMediaAssetsInput, Prisma.CourseUncheckedUpdateWithoutMediaAssetsInput>;
};
export type CourseUpdateWithoutMediaAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutMediaAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseUpsertWithWhereUniqueWithoutThumbnailInput = {
    where: Prisma.CourseWhereUniqueInput;
    update: Prisma.XOR<Prisma.CourseUpdateWithoutThumbnailInput, Prisma.CourseUncheckedUpdateWithoutThumbnailInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutThumbnailInput, Prisma.CourseUncheckedCreateWithoutThumbnailInput>;
};
export type CourseUpdateWithWhereUniqueWithoutThumbnailInput = {
    where: Prisma.CourseWhereUniqueInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutThumbnailInput, Prisma.CourseUncheckedUpdateWithoutThumbnailInput>;
};
export type CourseUpdateManyWithWhereWithoutThumbnailInput = {
    where: Prisma.CourseScalarWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateManyMutationInput, Prisma.CourseUncheckedUpdateManyWithoutThumbnailInput>;
};
export type CourseCreateWithoutQuizzesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutQuizzesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutQuizzesInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutQuizzesInput, Prisma.CourseUncheckedCreateWithoutQuizzesInput>;
};
export type CourseUpsertWithoutQuizzesInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutQuizzesInput, Prisma.CourseUncheckedUpdateWithoutQuizzesInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutQuizzesInput, Prisma.CourseUncheckedCreateWithoutQuizzesInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutQuizzesInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutQuizzesInput, Prisma.CourseUncheckedUpdateWithoutQuizzesInput>;
};
export type CourseUpdateWithoutQuizzesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutQuizzesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutQuizAttemptsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutQuizAttemptsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutQuizAttemptsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutQuizAttemptsInput, Prisma.CourseUncheckedCreateWithoutQuizAttemptsInput>;
};
export type CourseUpsertWithoutQuizAttemptsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutQuizAttemptsInput, Prisma.CourseUncheckedUpdateWithoutQuizAttemptsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutQuizAttemptsInput, Prisma.CourseUncheckedCreateWithoutQuizAttemptsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutQuizAttemptsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutQuizAttemptsInput, Prisma.CourseUncheckedUpdateWithoutQuizAttemptsInput>;
};
export type CourseUpdateWithoutQuizAttemptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutQuizAttemptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutEnrollmentsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutEnrollmentsInput, Prisma.CourseUncheckedCreateWithoutEnrollmentsInput>;
};
export type CourseUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutEnrollmentsInput, Prisma.CourseUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutEnrollmentsInput, Prisma.CourseUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutEnrollmentsInput, Prisma.CourseUncheckedUpdateWithoutEnrollmentsInput>;
};
export type CourseUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutLessonProgressInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutLessonProgressInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutLessonProgressInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutLessonProgressInput, Prisma.CourseUncheckedCreateWithoutLessonProgressInput>;
};
export type CourseUpsertWithoutLessonProgressInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutLessonProgressInput, Prisma.CourseUncheckedUpdateWithoutLessonProgressInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutLessonProgressInput, Prisma.CourseUncheckedCreateWithoutLessonProgressInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutLessonProgressInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutLessonProgressInput, Prisma.CourseUncheckedUpdateWithoutLessonProgressInput>;
};
export type CourseUpdateWithoutLessonProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutLessonProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutCouponsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutCouponsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutCouponsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutCouponsInput, Prisma.CourseUncheckedCreateWithoutCouponsInput>;
};
export type CourseUpsertWithoutCouponsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutCouponsInput, Prisma.CourseUncheckedUpdateWithoutCouponsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutCouponsInput, Prisma.CourseUncheckedCreateWithoutCouponsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutCouponsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutCouponsInput, Prisma.CourseUncheckedUpdateWithoutCouponsInput>;
};
export type CourseUpdateWithoutCouponsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutCouponsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutOrdersInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutOrdersInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutOrdersInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutOrdersInput, Prisma.CourseUncheckedCreateWithoutOrdersInput>;
};
export type CourseUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutOrdersInput, Prisma.CourseUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutOrdersInput, Prisma.CourseUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutOrdersInput, Prisma.CourseUncheckedUpdateWithoutOrdersInput>;
};
export type CourseUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutRevenueSharesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutRevenueSharesInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutRevenueSharesInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRevenueSharesInput, Prisma.CourseUncheckedCreateWithoutRevenueSharesInput>;
};
export type CourseUpsertWithoutRevenueSharesInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutRevenueSharesInput, Prisma.CourseUncheckedUpdateWithoutRevenueSharesInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRevenueSharesInput, Prisma.CourseUncheckedCreateWithoutRevenueSharesInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutRevenueSharesInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutRevenueSharesInput, Prisma.CourseUncheckedUpdateWithoutRevenueSharesInput>;
};
export type CourseUpdateWithoutRevenueSharesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutRevenueSharesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutEarningsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutEarningsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutEarningsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutEarningsInput, Prisma.CourseUncheckedCreateWithoutEarningsInput>;
};
export type CourseUpsertWithoutEarningsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutEarningsInput, Prisma.CourseUncheckedUpdateWithoutEarningsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutEarningsInput, Prisma.CourseUncheckedCreateWithoutEarningsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutEarningsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutEarningsInput, Prisma.CourseUncheckedUpdateWithoutEarningsInput>;
};
export type CourseUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutDailyAnalyticsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutDailyAnalyticsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutDailyAnalyticsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedCreateWithoutDailyAnalyticsInput>;
};
export type CourseUpsertWithoutDailyAnalyticsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedUpdateWithoutDailyAnalyticsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedCreateWithoutDailyAnalyticsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutDailyAnalyticsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutDailyAnalyticsInput, Prisma.CourseUncheckedUpdateWithoutDailyAnalyticsInput>;
};
export type CourseUpdateWithoutDailyAnalyticsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutDailyAnalyticsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutReviewsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutReviewsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutReviewsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutReviewsInput, Prisma.CourseUncheckedCreateWithoutReviewsInput>;
};
export type CourseUpsertWithoutReviewsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutReviewsInput, Prisma.CourseUncheckedUpdateWithoutReviewsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutReviewsInput, Prisma.CourseUncheckedCreateWithoutReviewsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutReviewsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutReviewsInput, Prisma.CourseUncheckedUpdateWithoutReviewsInput>;
};
export type CourseUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateWithoutRestoreRequestsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    courseAdmin: Prisma.UserCreateNestedOneWithoutAdminOfCoursesInput;
    thumbnail?: Prisma.MediaAssetCreateNestedOneWithoutThumbnailOfInput;
    slugRedirects?: Prisma.CourseSlugRedirectCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewCreateNestedManyWithoutCourseInput;
};
export type CourseUncheckedCreateWithoutRestoreRequestsInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput;
    teachers?: Prisma.CourseTeacherUncheckedCreateNestedManyWithoutCourseInput;
    nodes?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutCourseInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutCourseInput;
    mediaAssets?: Prisma.MediaAssetUncheckedCreateNestedManyWithoutCourseInput;
    quizzes?: Prisma.QuizUncheckedCreateNestedManyWithoutCourseInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedCreateNestedManyWithoutCourseInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput;
    lessonProgress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutCourseInput;
    coupons?: Prisma.CouponUncheckedCreateNestedManyWithoutCourseInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCourseInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutCourseInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput;
    reviews?: Prisma.CourseReviewUncheckedCreateNestedManyWithoutCourseInput;
};
export type CourseCreateOrConnectWithoutRestoreRequestsInput = {
    where: Prisma.CourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRestoreRequestsInput, Prisma.CourseUncheckedCreateWithoutRestoreRequestsInput>;
};
export type CourseUpsertWithoutRestoreRequestsInput = {
    update: Prisma.XOR<Prisma.CourseUpdateWithoutRestoreRequestsInput, Prisma.CourseUncheckedUpdateWithoutRestoreRequestsInput>;
    create: Prisma.XOR<Prisma.CourseCreateWithoutRestoreRequestsInput, Prisma.CourseUncheckedCreateWithoutRestoreRequestsInput>;
    where?: Prisma.CourseWhereInput;
};
export type CourseUpdateToOneWithWhereWithoutRestoreRequestsInput = {
    where?: Prisma.CourseWhereInput;
    data: Prisma.XOR<Prisma.CourseUpdateWithoutRestoreRequestsInput, Prisma.CourseUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type CourseUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseCreateManyCourseAdminInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    thumbnailMediaId?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseUpdateWithoutCourseAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    thumbnail?: Prisma.MediaAssetUpdateOneWithoutThumbnailOfNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutCourseAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateManyWithoutCourseAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    thumbnailMediaId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseCreateManyThumbnailInput = {
    id?: string;
    slug: string;
    title: string;
    subtitle?: string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language: $Enums.Locale;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    status?: $Enums.CourseStatus;
    courseAdminId: string;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteReason?: string | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseUpdateWithoutThumbnailInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseAdmin?: Prisma.UserUpdateOneRequiredWithoutAdminOfCoursesNestedInput;
    slugRedirects?: Prisma.CourseSlugRedirectUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateWithoutThumbnailInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    slugRedirects?: Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput;
    teachers?: Prisma.CourseTeacherUncheckedUpdateManyWithoutCourseNestedInput;
    nodes?: Prisma.ContentNodeUncheckedUpdateManyWithoutCourseNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput;
    mediaAssets?: Prisma.MediaAssetUncheckedUpdateManyWithoutCourseNestedInput;
    quizzes?: Prisma.QuizUncheckedUpdateManyWithoutCourseNestedInput;
    quizAttempts?: Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput;
    lessonProgress?: Prisma.LessonProgressUncheckedUpdateManyWithoutCourseNestedInput;
    coupons?: Prisma.CouponUncheckedUpdateManyWithoutCourseNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCourseNestedInput;
    revenueShares?: Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput;
    dailyAnalytics?: Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput;
    reviews?: Prisma.CourseReviewUncheckedUpdateManyWithoutCourseNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutCourseNestedInput;
};
export type CourseUncheckedUpdateManyWithoutThumbnailInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    subtitle?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overview?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    language?: Prisma.EnumLocaleFieldUpdateOperationsInput | $Enums.Locale;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCourseStatusFieldUpdateOperationsInput | $Enums.CourseStatus;
    courseAdminId?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type CourseCountOutputType
 */
export type CourseCountOutputType = {
    slugRedirects: number;
    teachers: number;
    nodes: number;
    revisions: number;
    mediaAssets: number;
    quizzes: number;
    quizAttempts: number;
    enrollments: number;
    lessonProgress: number;
    coupons: number;
    orders: number;
    revenueShares: number;
    earnings: number;
    dailyAnalytics: number;
    reviews: number;
    restoreRequests: number;
};
export type CourseCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    slugRedirects?: boolean | CourseCountOutputTypeCountSlugRedirectsArgs;
    teachers?: boolean | CourseCountOutputTypeCountTeachersArgs;
    nodes?: boolean | CourseCountOutputTypeCountNodesArgs;
    revisions?: boolean | CourseCountOutputTypeCountRevisionsArgs;
    mediaAssets?: boolean | CourseCountOutputTypeCountMediaAssetsArgs;
    quizzes?: boolean | CourseCountOutputTypeCountQuizzesArgs;
    quizAttempts?: boolean | CourseCountOutputTypeCountQuizAttemptsArgs;
    enrollments?: boolean | CourseCountOutputTypeCountEnrollmentsArgs;
    lessonProgress?: boolean | CourseCountOutputTypeCountLessonProgressArgs;
    coupons?: boolean | CourseCountOutputTypeCountCouponsArgs;
    orders?: boolean | CourseCountOutputTypeCountOrdersArgs;
    revenueShares?: boolean | CourseCountOutputTypeCountRevenueSharesArgs;
    earnings?: boolean | CourseCountOutputTypeCountEarningsArgs;
    dailyAnalytics?: boolean | CourseCountOutputTypeCountDailyAnalyticsArgs;
    reviews?: boolean | CourseCountOutputTypeCountReviewsArgs;
    restoreRequests?: boolean | CourseCountOutputTypeCountRestoreRequestsArgs;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseCountOutputType
     */
    select?: Prisma.CourseCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountSlugRedirectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseSlugRedirectWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountTeachersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseTeacherWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountNodesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentNodeWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountRevisionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentRevisionWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountMediaAssetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaAssetWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountQuizzesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuizWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountQuizAttemptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuizAttemptWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EnrollmentWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountLessonProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LessonProgressWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountCouponsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CouponWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountRevenueSharesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseRevenueShareWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountEarningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherEarningWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountDailyAnalyticsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalyticsDailyCourseWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountReviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseReviewWhereInput;
};
/**
 * CourseCountOutputType without action
 */
export type CourseCountOutputTypeCountRestoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NodeRestoreRequestWhereInput;
};
export type CourseSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slug?: boolean;
    title?: boolean;
    subtitle?: boolean;
    overview?: boolean;
    language?: boolean;
    thumbnailMediaId?: boolean;
    price?: boolean;
    currency?: boolean;
    status?: boolean;
    courseAdminId?: boolean;
    publishedAt?: boolean;
    firstPublishedAt?: boolean;
    createdById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    deleteReason?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    courseAdmin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    thumbnail?: boolean | Prisma.Course$thumbnailArgs<ExtArgs>;
    slugRedirects?: boolean | Prisma.Course$slugRedirectsArgs<ExtArgs>;
    teachers?: boolean | Prisma.Course$teachersArgs<ExtArgs>;
    nodes?: boolean | Prisma.Course$nodesArgs<ExtArgs>;
    revisions?: boolean | Prisma.Course$revisionsArgs<ExtArgs>;
    mediaAssets?: boolean | Prisma.Course$mediaAssetsArgs<ExtArgs>;
    quizzes?: boolean | Prisma.Course$quizzesArgs<ExtArgs>;
    quizAttempts?: boolean | Prisma.Course$quizAttemptsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Course$enrollmentsArgs<ExtArgs>;
    lessonProgress?: boolean | Prisma.Course$lessonProgressArgs<ExtArgs>;
    coupons?: boolean | Prisma.Course$couponsArgs<ExtArgs>;
    orders?: boolean | Prisma.Course$ordersArgs<ExtArgs>;
    revenueShares?: boolean | Prisma.Course$revenueSharesArgs<ExtArgs>;
    earnings?: boolean | Prisma.Course$earningsArgs<ExtArgs>;
    dailyAnalytics?: boolean | Prisma.Course$dailyAnalyticsArgs<ExtArgs>;
    reviews?: boolean | Prisma.Course$reviewsArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.Course$restoreRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.CourseCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["course"]>;
export type CourseSelectScalar = {
    id?: boolean;
    slug?: boolean;
    title?: boolean;
    subtitle?: boolean;
    overview?: boolean;
    language?: boolean;
    thumbnailMediaId?: boolean;
    price?: boolean;
    currency?: boolean;
    status?: boolean;
    courseAdminId?: boolean;
    publishedAt?: boolean;
    firstPublishedAt?: boolean;
    createdById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    deleteReason?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CourseOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "slug" | "title" | "subtitle" | "overview" | "language" | "thumbnailMediaId" | "price" | "currency" | "status" | "courseAdminId" | "publishedAt" | "firstPublishedAt" | "createdById" | "deletedAt" | "deletedById" | "deleteReason" | "lockVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["course"]>;
export type CourseInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    courseAdmin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    thumbnail?: boolean | Prisma.Course$thumbnailArgs<ExtArgs>;
    slugRedirects?: boolean | Prisma.Course$slugRedirectsArgs<ExtArgs>;
    teachers?: boolean | Prisma.Course$teachersArgs<ExtArgs>;
    nodes?: boolean | Prisma.Course$nodesArgs<ExtArgs>;
    revisions?: boolean | Prisma.Course$revisionsArgs<ExtArgs>;
    mediaAssets?: boolean | Prisma.Course$mediaAssetsArgs<ExtArgs>;
    quizzes?: boolean | Prisma.Course$quizzesArgs<ExtArgs>;
    quizAttempts?: boolean | Prisma.Course$quizAttemptsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Course$enrollmentsArgs<ExtArgs>;
    lessonProgress?: boolean | Prisma.Course$lessonProgressArgs<ExtArgs>;
    coupons?: boolean | Prisma.Course$couponsArgs<ExtArgs>;
    orders?: boolean | Prisma.Course$ordersArgs<ExtArgs>;
    revenueShares?: boolean | Prisma.Course$revenueSharesArgs<ExtArgs>;
    earnings?: boolean | Prisma.Course$earningsArgs<ExtArgs>;
    dailyAnalytics?: boolean | Prisma.Course$dailyAnalyticsArgs<ExtArgs>;
    reviews?: boolean | Prisma.Course$reviewsArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.Course$restoreRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.CourseCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $CoursePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Course";
    objects: {
        courseAdmin: Prisma.$UserPayload<ExtArgs>;
        thumbnail: Prisma.$MediaAssetPayload<ExtArgs> | null;
        slugRedirects: Prisma.$CourseSlugRedirectPayload<ExtArgs>[];
        teachers: Prisma.$CourseTeacherPayload<ExtArgs>[];
        nodes: Prisma.$ContentNodePayload<ExtArgs>[];
        revisions: Prisma.$ContentRevisionPayload<ExtArgs>[];
        mediaAssets: Prisma.$MediaAssetPayload<ExtArgs>[];
        quizzes: Prisma.$QuizPayload<ExtArgs>[];
        quizAttempts: Prisma.$QuizAttemptPayload<ExtArgs>[];
        enrollments: Prisma.$EnrollmentPayload<ExtArgs>[];
        lessonProgress: Prisma.$LessonProgressPayload<ExtArgs>[];
        coupons: Prisma.$CouponPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
        revenueShares: Prisma.$CourseRevenueSharePayload<ExtArgs>[];
        earnings: Prisma.$TeacherEarningPayload<ExtArgs>[];
        dailyAnalytics: Prisma.$AnalyticsDailyCoursePayload<ExtArgs>[];
        reviews: Prisma.$CourseReviewPayload<ExtArgs>[];
        restoreRequests: Prisma.$NodeRestoreRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        /**
         * Lower-case URL slug. Old slugs go to course_slug_redirects (trigger).
         */
        slug: string;
        title: string;
        subtitle: string | null;
        /**
         * Tiptap JSON of the free overview (V-02).
         */
        overview: runtime.JsonValue | null;
        /**
         * Each course is written in one language (decision #7).
         */
        language: $Enums.Locale;
        thumbnailMediaId: string | null;
        price: runtime.Decimal;
        currency: string;
        status: $Enums.CourseStatus;
        /**
         * Exactly one course admin, structurally (decision #8). Changing it is one
         * UPDATE; a trigger makes sure the new admin is an ACTIVE course teacher.
         */
        courseAdminId: string;
        publishedAt: Date | null;
        firstPublishedAt: Date | null;
        createdById: string;
        deletedAt: Date | null;
        deletedById: string | null;
        deleteReason: string | null;
        lockVersion: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["course"]>;
    composites: {};
};
export type CourseGetPayload<S extends boolean | null | undefined | CourseDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CoursePayload, S>;
export type CourseCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CourseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CourseCountAggregateInputType | true;
};
export interface CourseDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Course'];
        meta: {
            name: 'Course';
        };
    };
    /**
     * Find zero or one Course that matches the filter.
     * @param {CourseFindUniqueArgs} args - Arguments to find a Course
     * @example
     * // Get one Course
     * const course = await prisma.course.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CourseFindUniqueArgs>(args: Prisma.SelectSubset<T, CourseFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Course that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CourseFindUniqueOrThrowArgs} args - Arguments to find a Course
     * @example
     * // Get one Course
     * const course = await prisma.course.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CourseFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CourseFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Course that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseFindFirstArgs} args - Arguments to find a Course
     * @example
     * // Get one Course
     * const course = await prisma.course.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CourseFindFirstArgs>(args?: Prisma.SelectSubset<T, CourseFindFirstArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Course that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseFindFirstOrThrowArgs} args - Arguments to find a Course
     * @example
     * // Get one Course
     * const course = await prisma.course.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CourseFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CourseFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Courses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Courses
     * const courses = await prisma.course.findMany()
     *
     * // Get first 10 Courses
     * const courses = await prisma.course.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const courseWithIdOnly = await prisma.course.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CourseFindManyArgs>(args?: Prisma.SelectSubset<T, CourseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Course.
     * @param {CourseCreateArgs} args - Arguments to create a Course.
     * @example
     * // Create one Course
     * const Course = await prisma.course.create({
     *   data: {
     *     // ... data to create a Course
     *   }
     * })
     *
     */
    create<T extends CourseCreateArgs>(args: Prisma.SelectSubset<T, CourseCreateArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Courses.
     * @param {CourseCreateManyArgs} args - Arguments to create many Courses.
     * @example
     * // Create many Courses
     * const course = await prisma.course.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CourseCreateManyArgs>(args?: Prisma.SelectSubset<T, CourseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Course.
     * @param {CourseDeleteArgs} args - Arguments to delete one Course.
     * @example
     * // Delete one Course
     * const Course = await prisma.course.delete({
     *   where: {
     *     // ... filter to delete one Course
     *   }
     * })
     *
     */
    delete<T extends CourseDeleteArgs>(args: Prisma.SelectSubset<T, CourseDeleteArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Course.
     * @param {CourseUpdateArgs} args - Arguments to update one Course.
     * @example
     * // Update one Course
     * const course = await prisma.course.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CourseUpdateArgs>(args: Prisma.SelectSubset<T, CourseUpdateArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Courses.
     * @param {CourseDeleteManyArgs} args - Arguments to filter Courses to delete.
     * @example
     * // Delete a few Courses
     * const { count } = await prisma.course.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CourseDeleteManyArgs>(args?: Prisma.SelectSubset<T, CourseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Courses
     * const course = await prisma.course.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CourseUpdateManyArgs>(args: Prisma.SelectSubset<T, CourseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Course.
     * @param {CourseUpsertArgs} args - Arguments to update or create a Course.
     * @example
     * // Update or create a Course
     * const course = await prisma.course.upsert({
     *   create: {
     *     // ... data to create a Course
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Course we want to update
     *   }
     * })
     */
    upsert<T extends CourseUpsertArgs>(args: Prisma.SelectSubset<T, CourseUpsertArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseCountArgs} args - Arguments to filter Courses to count.
     * @example
     * // Count the number of Courses
     * const count = await prisma.course.count({
     *   where: {
     *     // ... the filter for the Courses we want to count
     *   }
     * })
    **/
    count<T extends CourseCountArgs>(args?: Prisma.Subset<T, CourseCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CourseCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Course.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CourseAggregateArgs>(args: Prisma.Subset<T, CourseAggregateArgs>): Prisma.PrismaPromise<GetCourseAggregateType<T>>;
    /**
     * Group by Course.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CourseGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CourseGroupByArgs['orderBy'];
    } : {
        orderBy?: CourseGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CourseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Course model
     */
    readonly fields: CourseFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Course.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CourseClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    courseAdmin<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    thumbnail<T extends Prisma.Course$thumbnailArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$thumbnailArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    slugRedirects<T extends Prisma.Course$slugRedirectsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$slugRedirectsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teachers<T extends Prisma.Course$teachersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$teachersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseTeacherPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    nodes<T extends Prisma.Course$nodesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$nodesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    revisions<T extends Prisma.Course$revisionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$revisionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    mediaAssets<T extends Prisma.Course$mediaAssetsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$mediaAssetsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quizzes<T extends Prisma.Course$quizzesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$quizzesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuizPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quizAttempts<T extends Prisma.Course$quizAttemptsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$quizAttemptsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    enrollments<T extends Prisma.Course$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lessonProgress<T extends Prisma.Course$lessonProgressArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$lessonProgressArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LessonProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    coupons<T extends Prisma.Course$couponsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$couponsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.Course$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    revenueShares<T extends Prisma.Course$revenueSharesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$revenueSharesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    earnings<T extends Prisma.Course$earningsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$earningsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dailyAnalytics<T extends Prisma.Course$dailyAnalyticsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$dailyAnalyticsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reviews<T extends Prisma.Course$reviewsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseReviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    restoreRequests<T extends Prisma.Course$restoreRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Course$restoreRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NodeRestoreRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Course model
 */
export interface CourseFieldRefs {
    readonly id: Prisma.FieldRef<"Course", 'String'>;
    readonly slug: Prisma.FieldRef<"Course", 'String'>;
    readonly title: Prisma.FieldRef<"Course", 'String'>;
    readonly subtitle: Prisma.FieldRef<"Course", 'String'>;
    readonly overview: Prisma.FieldRef<"Course", 'Json'>;
    readonly language: Prisma.FieldRef<"Course", 'Locale'>;
    readonly thumbnailMediaId: Prisma.FieldRef<"Course", 'String'>;
    readonly price: Prisma.FieldRef<"Course", 'Decimal'>;
    readonly currency: Prisma.FieldRef<"Course", 'String'>;
    readonly status: Prisma.FieldRef<"Course", 'CourseStatus'>;
    readonly courseAdminId: Prisma.FieldRef<"Course", 'String'>;
    readonly publishedAt: Prisma.FieldRef<"Course", 'DateTime'>;
    readonly firstPublishedAt: Prisma.FieldRef<"Course", 'DateTime'>;
    readonly createdById: Prisma.FieldRef<"Course", 'String'>;
    readonly deletedAt: Prisma.FieldRef<"Course", 'DateTime'>;
    readonly deletedById: Prisma.FieldRef<"Course", 'String'>;
    readonly deleteReason: Prisma.FieldRef<"Course", 'String'>;
    readonly lockVersion: Prisma.FieldRef<"Course", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Course", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Course", 'DateTime'>;
}
/**
 * Course findUnique
 */
export type CourseFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Course to fetch.
     */
    where: Prisma.CourseWhereUniqueInput;
};
/**
 * Course findUniqueOrThrow
 */
export type CourseFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Course to fetch.
     */
    where: Prisma.CourseWhereUniqueInput;
};
/**
 * Course findFirst
 */
export type CourseFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Course to fetch.
     */
    where?: Prisma.CourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Courses to fetch.
     */
    orderBy?: Prisma.CourseOrderByWithRelationInput | Prisma.CourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Courses.
     */
    cursor?: Prisma.CourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Courses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Courses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Courses.
     */
    distinct?: Prisma.CourseScalarFieldEnum | Prisma.CourseScalarFieldEnum[];
};
/**
 * Course findFirstOrThrow
 */
export type CourseFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Course to fetch.
     */
    where?: Prisma.CourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Courses to fetch.
     */
    orderBy?: Prisma.CourseOrderByWithRelationInput | Prisma.CourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Courses.
     */
    cursor?: Prisma.CourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Courses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Courses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Courses.
     */
    distinct?: Prisma.CourseScalarFieldEnum | Prisma.CourseScalarFieldEnum[];
};
/**
 * Course findMany
 */
export type CourseFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Courses to fetch.
     */
    where?: Prisma.CourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Courses to fetch.
     */
    orderBy?: Prisma.CourseOrderByWithRelationInput | Prisma.CourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Courses.
     */
    cursor?: Prisma.CourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Courses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Courses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Courses.
     */
    distinct?: Prisma.CourseScalarFieldEnum | Prisma.CourseScalarFieldEnum[];
};
/**
 * Course create
 */
export type CourseCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Course.
     */
    data: Prisma.XOR<Prisma.CourseCreateInput, Prisma.CourseUncheckedCreateInput>;
};
/**
 * Course createMany
 */
export type CourseCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Courses.
     */
    data: Prisma.CourseCreateManyInput | Prisma.CourseCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Course update
 */
export type CourseUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Course.
     */
    data: Prisma.XOR<Prisma.CourseUpdateInput, Prisma.CourseUncheckedUpdateInput>;
    /**
     * Choose, which Course to update.
     */
    where: Prisma.CourseWhereUniqueInput;
};
/**
 * Course updateMany
 */
export type CourseUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Courses.
     */
    data: Prisma.XOR<Prisma.CourseUpdateManyMutationInput, Prisma.CourseUncheckedUpdateManyInput>;
    /**
     * Filter which Courses to update
     */
    where?: Prisma.CourseWhereInput;
    /**
     * Limit how many Courses to update.
     */
    limit?: number;
};
/**
 * Course upsert
 */
export type CourseUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Course to update in case it exists.
     */
    where: Prisma.CourseWhereUniqueInput;
    /**
     * In case the Course found by the `where` argument doesn't exist, create a new Course with this data.
     */
    create: Prisma.XOR<Prisma.CourseCreateInput, Prisma.CourseUncheckedCreateInput>;
    /**
     * In case the Course was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CourseUpdateInput, Prisma.CourseUncheckedUpdateInput>;
};
/**
 * Course delete
 */
export type CourseDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Course to delete.
     */
    where: Prisma.CourseWhereUniqueInput;
};
/**
 * Course deleteMany
 */
export type CourseDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Courses to delete
     */
    where?: Prisma.CourseWhereInput;
    /**
     * Limit how many Courses to delete.
     */
    limit?: number;
};
/**
 * Course.thumbnail
 */
export type Course$thumbnailArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.slugRedirects
 */
export type Course$slugRedirectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    where?: Prisma.CourseSlugRedirectWhereInput;
    orderBy?: Prisma.CourseSlugRedirectOrderByWithRelationInput | Prisma.CourseSlugRedirectOrderByWithRelationInput[];
    cursor?: Prisma.CourseSlugRedirectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CourseSlugRedirectScalarFieldEnum | Prisma.CourseSlugRedirectScalarFieldEnum[];
};
/**
 * Course.teachers
 */
export type Course$teachersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.nodes
 */
export type Course$nodesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    where?: Prisma.ContentNodeWhereInput;
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentNodeScalarFieldEnum | Prisma.ContentNodeScalarFieldEnum[];
};
/**
 * Course.revisions
 */
export type Course$revisionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    where?: Prisma.ContentRevisionWhereInput;
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentRevisionScalarFieldEnum | Prisma.ContentRevisionScalarFieldEnum[];
};
/**
 * Course.mediaAssets
 */
export type Course$mediaAssetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput | Prisma.MediaAssetOrderByWithRelationInput[];
    cursor?: Prisma.MediaAssetWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MediaAssetScalarFieldEnum | Prisma.MediaAssetScalarFieldEnum[];
};
/**
 * Course.quizzes
 */
export type Course$quizzesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Quiz
     */
    select?: Prisma.QuizSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Quiz
     */
    omit?: Prisma.QuizOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizInclude<ExtArgs> | null;
    where?: Prisma.QuizWhereInput;
    orderBy?: Prisma.QuizOrderByWithRelationInput | Prisma.QuizOrderByWithRelationInput[];
    cursor?: Prisma.QuizWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuizScalarFieldEnum | Prisma.QuizScalarFieldEnum[];
};
/**
 * Course.quizAttempts
 */
export type Course$quizAttemptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.enrollments
 */
export type Course$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.lessonProgress
 */
export type Course$lessonProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.coupons
 */
export type Course$couponsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Coupon
     */
    select?: Prisma.CouponSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Coupon
     */
    omit?: Prisma.CouponOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CouponInclude<ExtArgs> | null;
    where?: Prisma.CouponWhereInput;
    orderBy?: Prisma.CouponOrderByWithRelationInput | Prisma.CouponOrderByWithRelationInput[];
    cursor?: Prisma.CouponWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CouponScalarFieldEnum | Prisma.CouponScalarFieldEnum[];
};
/**
 * Course.orders
 */
export type Course$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.revenueShares
 */
export type Course$revenueSharesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.earnings
 */
export type Course$earningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.dailyAnalytics
 */
export type Course$dailyAnalyticsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailyCourse
     */
    select?: Prisma.AnalyticsDailyCourseSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailyCourse
     */
    omit?: Prisma.AnalyticsDailyCourseOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnalyticsDailyCourseInclude<ExtArgs> | null;
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithRelationInput | Prisma.AnalyticsDailyCourseOrderByWithRelationInput[];
    cursor?: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AnalyticsDailyCourseScalarFieldEnum | Prisma.AnalyticsDailyCourseScalarFieldEnum[];
};
/**
 * Course.reviews
 */
export type Course$reviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course.restoreRequests
 */
export type Course$restoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Course without action
 */
export type CourseDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
