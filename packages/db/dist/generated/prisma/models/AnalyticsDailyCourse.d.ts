import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model AnalyticsDailyCourse
 * Daily rollup per course.
 */
export type AnalyticsDailyCourseModel = runtime.Types.Result.DefaultSelection<Prisma.$AnalyticsDailyCoursePayload>;
export type AggregateAnalyticsDailyCourse = {
    _count: AnalyticsDailyCourseCountAggregateOutputType | null;
    _avg: AnalyticsDailyCourseAvgAggregateOutputType | null;
    _sum: AnalyticsDailyCourseSumAggregateOutputType | null;
    _min: AnalyticsDailyCourseMinAggregateOutputType | null;
    _max: AnalyticsDailyCourseMaxAggregateOutputType | null;
};
export type AnalyticsDailyCourseAvgAggregateOutputType = {
    pageViews: number | null;
    uniqueVisitors: number | null;
    engagedSeconds: number | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    failedPayments: number | null;
    abandonedCheckouts: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    newEnrollments: number | null;
    completions: number | null;
    activeStudents: number | null;
};
export type AnalyticsDailyCourseSumAggregateOutputType = {
    pageViews: number | null;
    uniqueVisitors: number | null;
    engagedSeconds: bigint | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    failedPayments: number | null;
    abandonedCheckouts: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    newEnrollments: number | null;
    completions: number | null;
    activeStudents: number | null;
};
export type AnalyticsDailyCourseMinAggregateOutputType = {
    day: Date | null;
    courseId: string | null;
    pageViews: number | null;
    uniqueVisitors: number | null;
    engagedSeconds: bigint | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    failedPayments: number | null;
    abandonedCheckouts: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    newEnrollments: number | null;
    completions: number | null;
    activeStudents: number | null;
    computedAt: Date | null;
};
export type AnalyticsDailyCourseMaxAggregateOutputType = {
    day: Date | null;
    courseId: string | null;
    pageViews: number | null;
    uniqueVisitors: number | null;
    engagedSeconds: bigint | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    failedPayments: number | null;
    abandonedCheckouts: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    newEnrollments: number | null;
    completions: number | null;
    activeStudents: number | null;
    computedAt: Date | null;
};
export type AnalyticsDailyCourseCountAggregateOutputType = {
    day: number;
    courseId: number;
    pageViews: number;
    uniqueVisitors: number;
    engagedSeconds: number;
    signups: number;
    checkouts: number;
    paidOrders: number;
    failedPayments: number;
    abandonedCheckouts: number;
    revenue: number;
    refunds: number;
    newEnrollments: number;
    completions: number;
    activeStudents: number;
    computedAt: number;
    _all: number;
};
export type AnalyticsDailyCourseAvgAggregateInputType = {
    pageViews?: true;
    uniqueVisitors?: true;
    engagedSeconds?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    failedPayments?: true;
    abandonedCheckouts?: true;
    revenue?: true;
    refunds?: true;
    newEnrollments?: true;
    completions?: true;
    activeStudents?: true;
};
export type AnalyticsDailyCourseSumAggregateInputType = {
    pageViews?: true;
    uniqueVisitors?: true;
    engagedSeconds?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    failedPayments?: true;
    abandonedCheckouts?: true;
    revenue?: true;
    refunds?: true;
    newEnrollments?: true;
    completions?: true;
    activeStudents?: true;
};
export type AnalyticsDailyCourseMinAggregateInputType = {
    day?: true;
    courseId?: true;
    pageViews?: true;
    uniqueVisitors?: true;
    engagedSeconds?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    failedPayments?: true;
    abandonedCheckouts?: true;
    revenue?: true;
    refunds?: true;
    newEnrollments?: true;
    completions?: true;
    activeStudents?: true;
    computedAt?: true;
};
export type AnalyticsDailyCourseMaxAggregateInputType = {
    day?: true;
    courseId?: true;
    pageViews?: true;
    uniqueVisitors?: true;
    engagedSeconds?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    failedPayments?: true;
    abandonedCheckouts?: true;
    revenue?: true;
    refunds?: true;
    newEnrollments?: true;
    completions?: true;
    activeStudents?: true;
    computedAt?: true;
};
export type AnalyticsDailyCourseCountAggregateInputType = {
    day?: true;
    courseId?: true;
    pageViews?: true;
    uniqueVisitors?: true;
    engagedSeconds?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    failedPayments?: true;
    abandonedCheckouts?: true;
    revenue?: true;
    refunds?: true;
    newEnrollments?: true;
    completions?: true;
    activeStudents?: true;
    computedAt?: true;
    _all?: true;
};
export type AnalyticsDailyCourseAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyticsDailyCourse to aggregate.
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailyCourses to fetch.
     */
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithRelationInput | Prisma.AnalyticsDailyCourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailyCourses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailyCourses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AnalyticsDailyCourses
    **/
    _count?: true | AnalyticsDailyCourseCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AnalyticsDailyCourseAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AnalyticsDailyCourseSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AnalyticsDailyCourseMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AnalyticsDailyCourseMaxAggregateInputType;
};
export type GetAnalyticsDailyCourseAggregateType<T extends AnalyticsDailyCourseAggregateArgs> = {
    [P in keyof T & keyof AggregateAnalyticsDailyCourse]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnalyticsDailyCourse[P]> : Prisma.GetScalarType<T[P], AggregateAnalyticsDailyCourse[P]>;
};
export type AnalyticsDailyCourseGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithAggregationInput | Prisma.AnalyticsDailyCourseOrderByWithAggregationInput[];
    by: Prisma.AnalyticsDailyCourseScalarFieldEnum[] | Prisma.AnalyticsDailyCourseScalarFieldEnum;
    having?: Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AnalyticsDailyCourseCountAggregateInputType | true;
    _avg?: AnalyticsDailyCourseAvgAggregateInputType;
    _sum?: AnalyticsDailyCourseSumAggregateInputType;
    _min?: AnalyticsDailyCourseMinAggregateInputType;
    _max?: AnalyticsDailyCourseMaxAggregateInputType;
};
export type AnalyticsDailyCourseGroupByOutputType = {
    day: Date;
    courseId: string;
    pageViews: number;
    uniqueVisitors: number;
    engagedSeconds: bigint;
    signups: number;
    checkouts: number;
    paidOrders: number;
    failedPayments: number;
    abandonedCheckouts: number;
    revenue: runtime.Decimal;
    refunds: runtime.Decimal;
    newEnrollments: number;
    completions: number;
    activeStudents: number;
    computedAt: Date;
    _count: AnalyticsDailyCourseCountAggregateOutputType | null;
    _avg: AnalyticsDailyCourseAvgAggregateOutputType | null;
    _sum: AnalyticsDailyCourseSumAggregateOutputType | null;
    _min: AnalyticsDailyCourseMinAggregateOutputType | null;
    _max: AnalyticsDailyCourseMaxAggregateOutputType | null;
};
export type GetAnalyticsDailyCourseGroupByPayload<T extends AnalyticsDailyCourseGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AnalyticsDailyCourseGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AnalyticsDailyCourseGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AnalyticsDailyCourseGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AnalyticsDailyCourseGroupByOutputType[P]>;
}>>;
export type AnalyticsDailyCourseWhereInput = {
    AND?: Prisma.AnalyticsDailyCourseWhereInput | Prisma.AnalyticsDailyCourseWhereInput[];
    OR?: Prisma.AnalyticsDailyCourseWhereInput[];
    NOT?: Prisma.AnalyticsDailyCourseWhereInput | Prisma.AnalyticsDailyCourseWhereInput[];
    day?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
    courseId?: Prisma.StringFilter<"AnalyticsDailyCourse"> | string;
    pageViews?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    uniqueVisitors?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    engagedSeconds?: Prisma.BigIntFilter<"AnalyticsDailyCourse"> | bigint | number;
    signups?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    checkouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    paidOrders?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    failedPayments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    abandonedCheckouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    revenue?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    completions?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    activeStudents?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    computedAt?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
};
export type AnalyticsDailyCourseOrderByWithRelationInput = {
    day?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
    course?: Prisma.CourseOrderByWithRelationInput;
    _relevance?: Prisma.AnalyticsDailyCourseOrderByRelevanceInput;
};
export type AnalyticsDailyCourseWhereUniqueInput = Prisma.AtLeast<{
    day_courseId?: Prisma.AnalyticsDailyCourseDayCourseIdCompoundUniqueInput;
    AND?: Prisma.AnalyticsDailyCourseWhereInput | Prisma.AnalyticsDailyCourseWhereInput[];
    OR?: Prisma.AnalyticsDailyCourseWhereInput[];
    NOT?: Prisma.AnalyticsDailyCourseWhereInput | Prisma.AnalyticsDailyCourseWhereInput[];
    day?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
    courseId?: Prisma.StringFilter<"AnalyticsDailyCourse"> | string;
    pageViews?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    uniqueVisitors?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    engagedSeconds?: Prisma.BigIntFilter<"AnalyticsDailyCourse"> | bigint | number;
    signups?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    checkouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    paidOrders?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    failedPayments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    abandonedCheckouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    revenue?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    completions?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    activeStudents?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    computedAt?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
}, "day_courseId">;
export type AnalyticsDailyCourseOrderByWithAggregationInput = {
    day?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
    _count?: Prisma.AnalyticsDailyCourseCountOrderByAggregateInput;
    _avg?: Prisma.AnalyticsDailyCourseAvgOrderByAggregateInput;
    _max?: Prisma.AnalyticsDailyCourseMaxOrderByAggregateInput;
    _min?: Prisma.AnalyticsDailyCourseMinOrderByAggregateInput;
    _sum?: Prisma.AnalyticsDailyCourseSumOrderByAggregateInput;
};
export type AnalyticsDailyCourseScalarWhereWithAggregatesInput = {
    AND?: Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput | Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput[];
    OR?: Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput | Prisma.AnalyticsDailyCourseScalarWhereWithAggregatesInput[];
    day?: Prisma.DateTimeWithAggregatesFilter<"AnalyticsDailyCourse"> | Date | string;
    courseId?: Prisma.StringWithAggregatesFilter<"AnalyticsDailyCourse"> | string;
    pageViews?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    uniqueVisitors?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    engagedSeconds?: Prisma.BigIntWithAggregatesFilter<"AnalyticsDailyCourse"> | bigint | number;
    signups?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    checkouts?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    paidOrders?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    failedPayments?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    abandonedCheckouts?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    revenue?: Prisma.DecimalWithAggregatesFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalWithAggregatesFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    completions?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    activeStudents?: Prisma.IntWithAggregatesFilter<"AnalyticsDailyCourse"> | number;
    computedAt?: Prisma.DateTimeWithAggregatesFilter<"AnalyticsDailyCourse"> | Date | string;
};
export type AnalyticsDailyCourseCreateInput = {
    day: Date | string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutDailyAnalyticsInput;
};
export type AnalyticsDailyCourseUncheckedCreateInput = {
    day: Date | string;
    courseId: string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
};
export type AnalyticsDailyCourseUpdateInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutDailyAnalyticsNestedInput;
};
export type AnalyticsDailyCourseUncheckedUpdateInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseCreateManyInput = {
    day: Date | string;
    courseId: string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
};
export type AnalyticsDailyCourseUpdateManyMutationInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseUncheckedUpdateManyInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseListRelationFilter = {
    every?: Prisma.AnalyticsDailyCourseWhereInput;
    some?: Prisma.AnalyticsDailyCourseWhereInput;
    none?: Prisma.AnalyticsDailyCourseWhereInput;
};
export type AnalyticsDailyCourseOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseOrderByRelevanceInput = {
    fields: Prisma.AnalyticsDailyCourseOrderByRelevanceFieldEnum | Prisma.AnalyticsDailyCourseOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AnalyticsDailyCourseDayCourseIdCompoundUniqueInput = {
    day: Date | string;
    courseId: string;
};
export type AnalyticsDailyCourseCountOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseAvgOrderByAggregateInput = {
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseMaxOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseMinOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseSumOrderByAggregateInput = {
    pageViews?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    engagedSeconds?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    failedPayments?: Prisma.SortOrder;
    abandonedCheckouts?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    newEnrollments?: Prisma.SortOrder;
    completions?: Prisma.SortOrder;
    activeStudents?: Prisma.SortOrder;
};
export type AnalyticsDailyCourseCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput> | Prisma.AnalyticsDailyCourseCreateWithoutCourseInput[] | Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput | Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.AnalyticsDailyCourseCreateManyCourseInputEnvelope;
    connect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
};
export type AnalyticsDailyCourseUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput> | Prisma.AnalyticsDailyCourseCreateWithoutCourseInput[] | Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput | Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.AnalyticsDailyCourseCreateManyCourseInputEnvelope;
    connect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
};
export type AnalyticsDailyCourseUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput> | Prisma.AnalyticsDailyCourseCreateWithoutCourseInput[] | Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput | Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.AnalyticsDailyCourseUpsertWithWhereUniqueWithoutCourseInput | Prisma.AnalyticsDailyCourseUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.AnalyticsDailyCourseCreateManyCourseInputEnvelope;
    set?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    disconnect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    delete?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    connect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    update?: Prisma.AnalyticsDailyCourseUpdateWithWhereUniqueWithoutCourseInput | Prisma.AnalyticsDailyCourseUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.AnalyticsDailyCourseUpdateManyWithWhereWithoutCourseInput | Prisma.AnalyticsDailyCourseUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.AnalyticsDailyCourseScalarWhereInput | Prisma.AnalyticsDailyCourseScalarWhereInput[];
};
export type AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput> | Prisma.AnalyticsDailyCourseCreateWithoutCourseInput[] | Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput | Prisma.AnalyticsDailyCourseCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.AnalyticsDailyCourseUpsertWithWhereUniqueWithoutCourseInput | Prisma.AnalyticsDailyCourseUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.AnalyticsDailyCourseCreateManyCourseInputEnvelope;
    set?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    disconnect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    delete?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    connect?: Prisma.AnalyticsDailyCourseWhereUniqueInput | Prisma.AnalyticsDailyCourseWhereUniqueInput[];
    update?: Prisma.AnalyticsDailyCourseUpdateWithWhereUniqueWithoutCourseInput | Prisma.AnalyticsDailyCourseUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.AnalyticsDailyCourseUpdateManyWithWhereWithoutCourseInput | Prisma.AnalyticsDailyCourseUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.AnalyticsDailyCourseScalarWhereInput | Prisma.AnalyticsDailyCourseScalarWhereInput[];
};
export type AnalyticsDailyCourseCreateWithoutCourseInput = {
    day: Date | string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
};
export type AnalyticsDailyCourseUncheckedCreateWithoutCourseInput = {
    day: Date | string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
};
export type AnalyticsDailyCourseCreateOrConnectWithoutCourseInput = {
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput>;
};
export type AnalyticsDailyCourseCreateManyCourseInputEnvelope = {
    data: Prisma.AnalyticsDailyCourseCreateManyCourseInput | Prisma.AnalyticsDailyCourseCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type AnalyticsDailyCourseUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    update: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedCreateWithoutCourseInput>;
};
export type AnalyticsDailyCourseUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    data: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateWithoutCourseInput, Prisma.AnalyticsDailyCourseUncheckedUpdateWithoutCourseInput>;
};
export type AnalyticsDailyCourseUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.AnalyticsDailyCourseScalarWhereInput;
    data: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateManyMutationInput, Prisma.AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseInput>;
};
export type AnalyticsDailyCourseScalarWhereInput = {
    AND?: Prisma.AnalyticsDailyCourseScalarWhereInput | Prisma.AnalyticsDailyCourseScalarWhereInput[];
    OR?: Prisma.AnalyticsDailyCourseScalarWhereInput[];
    NOT?: Prisma.AnalyticsDailyCourseScalarWhereInput | Prisma.AnalyticsDailyCourseScalarWhereInput[];
    day?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
    courseId?: Prisma.StringFilter<"AnalyticsDailyCourse"> | string;
    pageViews?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    uniqueVisitors?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    engagedSeconds?: Prisma.BigIntFilter<"AnalyticsDailyCourse"> | bigint | number;
    signups?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    checkouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    paidOrders?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    failedPayments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    abandonedCheckouts?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    revenue?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFilter<"AnalyticsDailyCourse"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    completions?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    activeStudents?: Prisma.IntFilter<"AnalyticsDailyCourse"> | number;
    computedAt?: Prisma.DateTimeFilter<"AnalyticsDailyCourse"> | Date | string;
};
export type AnalyticsDailyCourseCreateManyCourseInput = {
    day: Date | string;
    pageViews?: number;
    uniqueVisitors?: number;
    engagedSeconds?: bigint | number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    failedPayments?: number;
    abandonedCheckouts?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: number;
    completions?: number;
    activeStudents?: number;
    computedAt?: Date | string;
};
export type AnalyticsDailyCourseUpdateWithoutCourseInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseUncheckedUpdateWithoutCourseInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseUncheckedUpdateManyWithoutCourseInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageViews?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    engagedSeconds?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    failedPayments?: Prisma.IntFieldUpdateOperationsInput | number;
    abandonedCheckouts?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    newEnrollments?: Prisma.IntFieldUpdateOperationsInput | number;
    completions?: Prisma.IntFieldUpdateOperationsInput | number;
    activeStudents?: Prisma.IntFieldUpdateOperationsInput | number;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailyCourseSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    day?: boolean;
    courseId?: boolean;
    pageViews?: boolean;
    uniqueVisitors?: boolean;
    engagedSeconds?: boolean;
    signups?: boolean;
    checkouts?: boolean;
    paidOrders?: boolean;
    failedPayments?: boolean;
    abandonedCheckouts?: boolean;
    revenue?: boolean;
    refunds?: boolean;
    newEnrollments?: boolean;
    completions?: boolean;
    activeStudents?: boolean;
    computedAt?: boolean;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analyticsDailyCourse"]>;
export type AnalyticsDailyCourseSelectScalar = {
    day?: boolean;
    courseId?: boolean;
    pageViews?: boolean;
    uniqueVisitors?: boolean;
    engagedSeconds?: boolean;
    signups?: boolean;
    checkouts?: boolean;
    paidOrders?: boolean;
    failedPayments?: boolean;
    abandonedCheckouts?: boolean;
    revenue?: boolean;
    refunds?: boolean;
    newEnrollments?: boolean;
    completions?: boolean;
    activeStudents?: boolean;
    computedAt?: boolean;
};
export type AnalyticsDailyCourseOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"day" | "courseId" | "pageViews" | "uniqueVisitors" | "engagedSeconds" | "signups" | "checkouts" | "paidOrders" | "failedPayments" | "abandonedCheckouts" | "revenue" | "refunds" | "newEnrollments" | "completions" | "activeStudents" | "computedAt", ExtArgs["result"]["analyticsDailyCourse"]>;
export type AnalyticsDailyCourseInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
};
export type $AnalyticsDailyCoursePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AnalyticsDailyCourse";
    objects: {
        course: Prisma.$CoursePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        day: Date;
        courseId: string;
        pageViews: number;
        uniqueVisitors: number;
        engagedSeconds: bigint;
        signups: number;
        checkouts: number;
        paidOrders: number;
        failedPayments: number;
        abandonedCheckouts: number;
        revenue: runtime.Decimal;
        refunds: runtime.Decimal;
        newEnrollments: number;
        completions: number;
        activeStudents: number;
        computedAt: Date;
    }, ExtArgs["result"]["analyticsDailyCourse"]>;
    composites: {};
};
export type AnalyticsDailyCourseGetPayload<S extends boolean | null | undefined | AnalyticsDailyCourseDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload, S>;
export type AnalyticsDailyCourseCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AnalyticsDailyCourseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnalyticsDailyCourseCountAggregateInputType | true;
};
export interface AnalyticsDailyCourseDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AnalyticsDailyCourse'];
        meta: {
            name: 'AnalyticsDailyCourse';
        };
    };
    /**
     * Find zero or one AnalyticsDailyCourse that matches the filter.
     * @param {AnalyticsDailyCourseFindUniqueArgs} args - Arguments to find a AnalyticsDailyCourse
     * @example
     * // Get one AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalyticsDailyCourseFindUniqueArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AnalyticsDailyCourse that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalyticsDailyCourseFindUniqueOrThrowArgs} args - Arguments to find a AnalyticsDailyCourse
     * @example
     * // Get one AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalyticsDailyCourseFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AnalyticsDailyCourse that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseFindFirstArgs} args - Arguments to find a AnalyticsDailyCourse
     * @example
     * // Get one AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalyticsDailyCourseFindFirstArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailyCourseFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AnalyticsDailyCourse that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseFindFirstOrThrowArgs} args - Arguments to find a AnalyticsDailyCourse
     * @example
     * // Get one AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalyticsDailyCourseFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailyCourseFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AnalyticsDailyCourses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalyticsDailyCourses
     * const analyticsDailyCourses = await prisma.analyticsDailyCourse.findMany()
     *
     * // Get first 10 AnalyticsDailyCourses
     * const analyticsDailyCourses = await prisma.analyticsDailyCourse.findMany({ take: 10 })
     *
     * // Only select the `day`
     * const analyticsDailyCourseWithDayOnly = await prisma.analyticsDailyCourse.findMany({ select: { day: true } })
     *
     */
    findMany<T extends AnalyticsDailyCourseFindManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailyCourseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AnalyticsDailyCourse.
     * @param {AnalyticsDailyCourseCreateArgs} args - Arguments to create a AnalyticsDailyCourse.
     * @example
     * // Create one AnalyticsDailyCourse
     * const AnalyticsDailyCourse = await prisma.analyticsDailyCourse.create({
     *   data: {
     *     // ... data to create a AnalyticsDailyCourse
     *   }
     * })
     *
     */
    create<T extends AnalyticsDailyCourseCreateArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseCreateArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AnalyticsDailyCourses.
     * @param {AnalyticsDailyCourseCreateManyArgs} args - Arguments to create many AnalyticsDailyCourses.
     * @example
     * // Create many AnalyticsDailyCourses
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AnalyticsDailyCourseCreateManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailyCourseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a AnalyticsDailyCourse.
     * @param {AnalyticsDailyCourseDeleteArgs} args - Arguments to delete one AnalyticsDailyCourse.
     * @example
     * // Delete one AnalyticsDailyCourse
     * const AnalyticsDailyCourse = await prisma.analyticsDailyCourse.delete({
     *   where: {
     *     // ... filter to delete one AnalyticsDailyCourse
     *   }
     * })
     *
     */
    delete<T extends AnalyticsDailyCourseDeleteArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseDeleteArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AnalyticsDailyCourse.
     * @param {AnalyticsDailyCourseUpdateArgs} args - Arguments to update one AnalyticsDailyCourse.
     * @example
     * // Update one AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AnalyticsDailyCourseUpdateArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseUpdateArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AnalyticsDailyCourses.
     * @param {AnalyticsDailyCourseDeleteManyArgs} args - Arguments to filter AnalyticsDailyCourses to delete.
     * @example
     * // Delete a few AnalyticsDailyCourses
     * const { count } = await prisma.analyticsDailyCourse.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AnalyticsDailyCourseDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailyCourseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AnalyticsDailyCourses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalyticsDailyCourses
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AnalyticsDailyCourseUpdateManyArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one AnalyticsDailyCourse.
     * @param {AnalyticsDailyCourseUpsertArgs} args - Arguments to update or create a AnalyticsDailyCourse.
     * @example
     * // Update or create a AnalyticsDailyCourse
     * const analyticsDailyCourse = await prisma.analyticsDailyCourse.upsert({
     *   create: {
     *     // ... data to create a AnalyticsDailyCourse
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalyticsDailyCourse we want to update
     *   }
     * })
     */
    upsert<T extends AnalyticsDailyCourseUpsertArgs>(args: Prisma.SelectSubset<T, AnalyticsDailyCourseUpsertArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailyCourseClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailyCoursePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AnalyticsDailyCourses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseCountArgs} args - Arguments to filter AnalyticsDailyCourses to count.
     * @example
     * // Count the number of AnalyticsDailyCourses
     * const count = await prisma.analyticsDailyCourse.count({
     *   where: {
     *     // ... the filter for the AnalyticsDailyCourses we want to count
     *   }
     * })
    **/
    count<T extends AnalyticsDailyCourseCountArgs>(args?: Prisma.Subset<T, AnalyticsDailyCourseCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AnalyticsDailyCourseCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AnalyticsDailyCourse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnalyticsDailyCourseAggregateArgs>(args: Prisma.Subset<T, AnalyticsDailyCourseAggregateArgs>): Prisma.PrismaPromise<GetAnalyticsDailyCourseAggregateType<T>>;
    /**
     * Group by AnalyticsDailyCourse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailyCourseGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AnalyticsDailyCourseGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AnalyticsDailyCourseGroupByArgs['orderBy'];
    } : {
        orderBy?: AnalyticsDailyCourseGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AnalyticsDailyCourseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalyticsDailyCourseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AnalyticsDailyCourse model
     */
    readonly fields: AnalyticsDailyCourseFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AnalyticsDailyCourse.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AnalyticsDailyCourseClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the AnalyticsDailyCourse model
 */
export interface AnalyticsDailyCourseFieldRefs {
    readonly day: Prisma.FieldRef<"AnalyticsDailyCourse", 'DateTime'>;
    readonly courseId: Prisma.FieldRef<"AnalyticsDailyCourse", 'String'>;
    readonly pageViews: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly uniqueVisitors: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly engagedSeconds: Prisma.FieldRef<"AnalyticsDailyCourse", 'BigInt'>;
    readonly signups: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly checkouts: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly paidOrders: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly failedPayments: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly abandonedCheckouts: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly revenue: Prisma.FieldRef<"AnalyticsDailyCourse", 'Decimal'>;
    readonly refunds: Prisma.FieldRef<"AnalyticsDailyCourse", 'Decimal'>;
    readonly newEnrollments: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly completions: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly activeStudents: Prisma.FieldRef<"AnalyticsDailyCourse", 'Int'>;
    readonly computedAt: Prisma.FieldRef<"AnalyticsDailyCourse", 'DateTime'>;
}
/**
 * AnalyticsDailyCourse findUnique
 */
export type AnalyticsDailyCourseFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AnalyticsDailyCourse to fetch.
     */
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
};
/**
 * AnalyticsDailyCourse findUniqueOrThrow
 */
export type AnalyticsDailyCourseFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AnalyticsDailyCourse to fetch.
     */
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
};
/**
 * AnalyticsDailyCourse findFirst
 */
export type AnalyticsDailyCourseFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AnalyticsDailyCourse to fetch.
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailyCourses to fetch.
     */
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithRelationInput | Prisma.AnalyticsDailyCourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AnalyticsDailyCourses.
     */
    cursor?: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailyCourses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailyCourses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailyCourses.
     */
    distinct?: Prisma.AnalyticsDailyCourseScalarFieldEnum | Prisma.AnalyticsDailyCourseScalarFieldEnum[];
};
/**
 * AnalyticsDailyCourse findFirstOrThrow
 */
export type AnalyticsDailyCourseFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AnalyticsDailyCourse to fetch.
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailyCourses to fetch.
     */
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithRelationInput | Prisma.AnalyticsDailyCourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AnalyticsDailyCourses.
     */
    cursor?: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailyCourses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailyCourses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailyCourses.
     */
    distinct?: Prisma.AnalyticsDailyCourseScalarFieldEnum | Prisma.AnalyticsDailyCourseScalarFieldEnum[];
};
/**
 * AnalyticsDailyCourse findMany
 */
export type AnalyticsDailyCourseFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AnalyticsDailyCourses to fetch.
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailyCourses to fetch.
     */
    orderBy?: Prisma.AnalyticsDailyCourseOrderByWithRelationInput | Prisma.AnalyticsDailyCourseOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AnalyticsDailyCourses.
     */
    cursor?: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailyCourses from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailyCourses.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailyCourses.
     */
    distinct?: Prisma.AnalyticsDailyCourseScalarFieldEnum | Prisma.AnalyticsDailyCourseScalarFieldEnum[];
};
/**
 * AnalyticsDailyCourse create
 */
export type AnalyticsDailyCourseCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a AnalyticsDailyCourse.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateInput, Prisma.AnalyticsDailyCourseUncheckedCreateInput>;
};
/**
 * AnalyticsDailyCourse createMany
 */
export type AnalyticsDailyCourseCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalyticsDailyCourses.
     */
    data: Prisma.AnalyticsDailyCourseCreateManyInput | Prisma.AnalyticsDailyCourseCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AnalyticsDailyCourse update
 */
export type AnalyticsDailyCourseUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a AnalyticsDailyCourse.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateInput, Prisma.AnalyticsDailyCourseUncheckedUpdateInput>;
    /**
     * Choose, which AnalyticsDailyCourse to update.
     */
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
};
/**
 * AnalyticsDailyCourse updateMany
 */
export type AnalyticsDailyCourseUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalyticsDailyCourses.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateManyMutationInput, Prisma.AnalyticsDailyCourseUncheckedUpdateManyInput>;
    /**
     * Filter which AnalyticsDailyCourses to update
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * Limit how many AnalyticsDailyCourses to update.
     */
    limit?: number;
};
/**
 * AnalyticsDailyCourse upsert
 */
export type AnalyticsDailyCourseUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the AnalyticsDailyCourse to update in case it exists.
     */
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
    /**
     * In case the AnalyticsDailyCourse found by the `where` argument doesn't exist, create a new AnalyticsDailyCourse with this data.
     */
    create: Prisma.XOR<Prisma.AnalyticsDailyCourseCreateInput, Prisma.AnalyticsDailyCourseUncheckedCreateInput>;
    /**
     * In case the AnalyticsDailyCourse was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AnalyticsDailyCourseUpdateInput, Prisma.AnalyticsDailyCourseUncheckedUpdateInput>;
};
/**
 * AnalyticsDailyCourse delete
 */
export type AnalyticsDailyCourseDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which AnalyticsDailyCourse to delete.
     */
    where: Prisma.AnalyticsDailyCourseWhereUniqueInput;
};
/**
 * AnalyticsDailyCourse deleteMany
 */
export type AnalyticsDailyCourseDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyticsDailyCourses to delete
     */
    where?: Prisma.AnalyticsDailyCourseWhereInput;
    /**
     * Limit how many AnalyticsDailyCourses to delete.
     */
    limit?: number;
};
/**
 * AnalyticsDailyCourse without action
 */
export type AnalyticsDailyCourseDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
