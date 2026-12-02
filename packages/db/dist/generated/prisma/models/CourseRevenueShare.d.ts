import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model CourseRevenueShare
 * Rate per teacher per course with history. Half-open periods
 * [effective_from, effective_to). No overlap per teacher, total ≤ 100 %.
 */
export type CourseRevenueShareModel = runtime.Types.Result.DefaultSelection<Prisma.$CourseRevenueSharePayload>;
export type AggregateCourseRevenueShare = {
    _count: CourseRevenueShareCountAggregateOutputType | null;
    _avg: CourseRevenueShareAvgAggregateOutputType | null;
    _sum: CourseRevenueShareSumAggregateOutputType | null;
    _min: CourseRevenueShareMinAggregateOutputType | null;
    _max: CourseRevenueShareMaxAggregateOutputType | null;
};
export type CourseRevenueShareAvgAggregateOutputType = {
    sharePercent: runtime.Decimal | null;
};
export type CourseRevenueShareSumAggregateOutputType = {
    sharePercent: runtime.Decimal | null;
};
export type CourseRevenueShareMinAggregateOutputType = {
    id: string | null;
    courseId: string | null;
    teacherId: string | null;
    sharePercent: runtime.Decimal | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    note: string | null;
    setById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CourseRevenueShareMaxAggregateOutputType = {
    id: string | null;
    courseId: string | null;
    teacherId: string | null;
    sharePercent: runtime.Decimal | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    note: string | null;
    setById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CourseRevenueShareCountAggregateOutputType = {
    id: number;
    courseId: number;
    teacherId: number;
    sharePercent: number;
    effectiveFrom: number;
    effectiveTo: number;
    note: number;
    setById: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CourseRevenueShareAvgAggregateInputType = {
    sharePercent?: true;
};
export type CourseRevenueShareSumAggregateInputType = {
    sharePercent?: true;
};
export type CourseRevenueShareMinAggregateInputType = {
    id?: true;
    courseId?: true;
    teacherId?: true;
    sharePercent?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    note?: true;
    setById?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CourseRevenueShareMaxAggregateInputType = {
    id?: true;
    courseId?: true;
    teacherId?: true;
    sharePercent?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    note?: true;
    setById?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CourseRevenueShareCountAggregateInputType = {
    id?: true;
    courseId?: true;
    teacherId?: true;
    sharePercent?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    note?: true;
    setById?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CourseRevenueShareAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CourseRevenueShare to aggregate.
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseRevenueShares to fetch.
     */
    orderBy?: Prisma.CourseRevenueShareOrderByWithRelationInput | Prisma.CourseRevenueShareOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CourseRevenueShareWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseRevenueShares from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseRevenueShares.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned CourseRevenueShares
    **/
    _count?: true | CourseRevenueShareCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CourseRevenueShareAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CourseRevenueShareSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CourseRevenueShareMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CourseRevenueShareMaxAggregateInputType;
};
export type GetCourseRevenueShareAggregateType<T extends CourseRevenueShareAggregateArgs> = {
    [P in keyof T & keyof AggregateCourseRevenueShare]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCourseRevenueShare[P]> : Prisma.GetScalarType<T[P], AggregateCourseRevenueShare[P]>;
};
export type CourseRevenueShareGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseRevenueShareWhereInput;
    orderBy?: Prisma.CourseRevenueShareOrderByWithAggregationInput | Prisma.CourseRevenueShareOrderByWithAggregationInput[];
    by: Prisma.CourseRevenueShareScalarFieldEnum[] | Prisma.CourseRevenueShareScalarFieldEnum;
    having?: Prisma.CourseRevenueShareScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CourseRevenueShareCountAggregateInputType | true;
    _avg?: CourseRevenueShareAvgAggregateInputType;
    _sum?: CourseRevenueShareSumAggregateInputType;
    _min?: CourseRevenueShareMinAggregateInputType;
    _max?: CourseRevenueShareMaxAggregateInputType;
};
export type CourseRevenueShareGroupByOutputType = {
    id: string;
    courseId: string;
    teacherId: string;
    sharePercent: runtime.Decimal;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    note: string | null;
    setById: string;
    createdAt: Date;
    updatedAt: Date;
    _count: CourseRevenueShareCountAggregateOutputType | null;
    _avg: CourseRevenueShareAvgAggregateOutputType | null;
    _sum: CourseRevenueShareSumAggregateOutputType | null;
    _min: CourseRevenueShareMinAggregateOutputType | null;
    _max: CourseRevenueShareMaxAggregateOutputType | null;
};
export type GetCourseRevenueShareGroupByPayload<T extends CourseRevenueShareGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CourseRevenueShareGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CourseRevenueShareGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CourseRevenueShareGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CourseRevenueShareGroupByOutputType[P]>;
}>>;
export type CourseRevenueShareWhereInput = {
    AND?: Prisma.CourseRevenueShareWhereInput | Prisma.CourseRevenueShareWhereInput[];
    OR?: Prisma.CourseRevenueShareWhereInput[];
    NOT?: Prisma.CourseRevenueShareWhereInput | Prisma.CourseRevenueShareWhereInput[];
    id?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    courseId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    teacherId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    sharePercent?: Prisma.DecimalFilter<"CourseRevenueShare"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"CourseRevenueShare"> | Date | string | null;
    note?: Prisma.StringNullableFilter<"CourseRevenueShare"> | string | null;
    setById?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    teacher?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type CourseRevenueShareOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    setById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    course?: Prisma.CourseOrderByWithRelationInput;
    teacher?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.CourseRevenueShareOrderByRelevanceInput;
};
export type CourseRevenueShareWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CourseRevenueShareWhereInput | Prisma.CourseRevenueShareWhereInput[];
    OR?: Prisma.CourseRevenueShareWhereInput[];
    NOT?: Prisma.CourseRevenueShareWhereInput | Prisma.CourseRevenueShareWhereInput[];
    courseId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    teacherId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    sharePercent?: Prisma.DecimalFilter<"CourseRevenueShare"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"CourseRevenueShare"> | Date | string | null;
    note?: Prisma.StringNullableFilter<"CourseRevenueShare"> | string | null;
    setById?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    teacher?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type CourseRevenueShareOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    setById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CourseRevenueShareCountOrderByAggregateInput;
    _avg?: Prisma.CourseRevenueShareAvgOrderByAggregateInput;
    _max?: Prisma.CourseRevenueShareMaxOrderByAggregateInput;
    _min?: Prisma.CourseRevenueShareMinOrderByAggregateInput;
    _sum?: Prisma.CourseRevenueShareSumOrderByAggregateInput;
};
export type CourseRevenueShareScalarWhereWithAggregatesInput = {
    AND?: Prisma.CourseRevenueShareScalarWhereWithAggregatesInput | Prisma.CourseRevenueShareScalarWhereWithAggregatesInput[];
    OR?: Prisma.CourseRevenueShareScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CourseRevenueShareScalarWhereWithAggregatesInput | Prisma.CourseRevenueShareScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CourseRevenueShare"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"CourseRevenueShare"> | string;
    teacherId?: Prisma.StringWithAggregatesFilter<"CourseRevenueShare"> | string;
    sharePercent?: Prisma.DecimalWithAggregatesFilter<"CourseRevenueShare"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"CourseRevenueShare"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"CourseRevenueShare"> | Date | string | null;
    note?: Prisma.StringNullableWithAggregatesFilter<"CourseRevenueShare"> | string | null;
    setById?: Prisma.StringWithAggregatesFilter<"CourseRevenueShare"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CourseRevenueShare"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"CourseRevenueShare"> | Date | string;
};
export type CourseRevenueShareCreateInput = {
    id?: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutRevenueSharesInput;
    teacher: Prisma.UserCreateNestedOneWithoutRevenueSharesInput;
};
export type CourseRevenueShareUncheckedCreateInput = {
    id?: string;
    courseId: string;
    teacherId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevenueSharesNestedInput;
    teacher?: Prisma.UserUpdateOneRequiredWithoutRevenueSharesNestedInput;
};
export type CourseRevenueShareUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareCreateManyInput = {
    id?: string;
    courseId: string;
    teacherId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareListRelationFilter = {
    every?: Prisma.CourseRevenueShareWhereInput;
    some?: Prisma.CourseRevenueShareWhereInput;
    none?: Prisma.CourseRevenueShareWhereInput;
};
export type CourseRevenueShareOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CourseRevenueShareOrderByRelevanceInput = {
    fields: Prisma.CourseRevenueShareOrderByRelevanceFieldEnum | Prisma.CourseRevenueShareOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type CourseRevenueShareCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    setById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseRevenueShareAvgOrderByAggregateInput = {
    sharePercent?: Prisma.SortOrder;
};
export type CourseRevenueShareMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    setById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseRevenueShareMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    setById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CourseRevenueShareSumOrderByAggregateInput = {
    sharePercent?: Prisma.SortOrder;
};
export type CourseRevenueShareCreateNestedManyWithoutTeacherInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput> | Prisma.CourseRevenueShareCreateWithoutTeacherInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput | Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyTeacherInputEnvelope;
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
};
export type CourseRevenueShareUncheckedCreateNestedManyWithoutTeacherInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput> | Prisma.CourseRevenueShareCreateWithoutTeacherInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput | Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyTeacherInputEnvelope;
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
};
export type CourseRevenueShareUpdateManyWithoutTeacherNestedInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput> | Prisma.CourseRevenueShareCreateWithoutTeacherInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput | Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput[];
    upsert?: Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutTeacherInput | Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutTeacherInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyTeacherInputEnvelope;
    set?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    disconnect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    delete?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    update?: Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutTeacherInput | Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutTeacherInput[];
    updateMany?: Prisma.CourseRevenueShareUpdateManyWithWhereWithoutTeacherInput | Prisma.CourseRevenueShareUpdateManyWithWhereWithoutTeacherInput[];
    deleteMany?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
};
export type CourseRevenueShareUncheckedUpdateManyWithoutTeacherNestedInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput> | Prisma.CourseRevenueShareCreateWithoutTeacherInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput | Prisma.CourseRevenueShareCreateOrConnectWithoutTeacherInput[];
    upsert?: Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutTeacherInput | Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutTeacherInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyTeacherInputEnvelope;
    set?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    disconnect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    delete?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    update?: Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutTeacherInput | Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutTeacherInput[];
    updateMany?: Prisma.CourseRevenueShareUpdateManyWithWhereWithoutTeacherInput | Prisma.CourseRevenueShareUpdateManyWithWhereWithoutTeacherInput[];
    deleteMany?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
};
export type CourseRevenueShareCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput> | Prisma.CourseRevenueShareCreateWithoutCourseInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput | Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyCourseInputEnvelope;
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
};
export type CourseRevenueShareUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput> | Prisma.CourseRevenueShareCreateWithoutCourseInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput | Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyCourseInputEnvelope;
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
};
export type CourseRevenueShareUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput> | Prisma.CourseRevenueShareCreateWithoutCourseInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput | Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutCourseInput | Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyCourseInputEnvelope;
    set?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    disconnect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    delete?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    update?: Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutCourseInput | Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CourseRevenueShareUpdateManyWithWhereWithoutCourseInput | Prisma.CourseRevenueShareUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
};
export type CourseRevenueShareUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput> | Prisma.CourseRevenueShareCreateWithoutCourseInput[] | Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput | Prisma.CourseRevenueShareCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutCourseInput | Prisma.CourseRevenueShareUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CourseRevenueShareCreateManyCourseInputEnvelope;
    set?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    disconnect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    delete?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    connect?: Prisma.CourseRevenueShareWhereUniqueInput | Prisma.CourseRevenueShareWhereUniqueInput[];
    update?: Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutCourseInput | Prisma.CourseRevenueShareUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CourseRevenueShareUpdateManyWithWhereWithoutCourseInput | Prisma.CourseRevenueShareUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
};
export type CourseRevenueShareCreateWithoutTeacherInput = {
    id?: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutRevenueSharesInput;
};
export type CourseRevenueShareUncheckedCreateWithoutTeacherInput = {
    id?: string;
    courseId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareCreateOrConnectWithoutTeacherInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput>;
};
export type CourseRevenueShareCreateManyTeacherInputEnvelope = {
    data: Prisma.CourseRevenueShareCreateManyTeacherInput | Prisma.CourseRevenueShareCreateManyTeacherInput[];
    skipDuplicates?: boolean;
};
export type CourseRevenueShareUpsertWithWhereUniqueWithoutTeacherInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    update: Prisma.XOR<Prisma.CourseRevenueShareUpdateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedUpdateWithoutTeacherInput>;
    create: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedCreateWithoutTeacherInput>;
};
export type CourseRevenueShareUpdateWithWhereUniqueWithoutTeacherInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateWithoutTeacherInput, Prisma.CourseRevenueShareUncheckedUpdateWithoutTeacherInput>;
};
export type CourseRevenueShareUpdateManyWithWhereWithoutTeacherInput = {
    where: Prisma.CourseRevenueShareScalarWhereInput;
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateManyMutationInput, Prisma.CourseRevenueShareUncheckedUpdateManyWithoutTeacherInput>;
};
export type CourseRevenueShareScalarWhereInput = {
    AND?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
    OR?: Prisma.CourseRevenueShareScalarWhereInput[];
    NOT?: Prisma.CourseRevenueShareScalarWhereInput | Prisma.CourseRevenueShareScalarWhereInput[];
    id?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    courseId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    teacherId?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    sharePercent?: Prisma.DecimalFilter<"CourseRevenueShare"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"CourseRevenueShare"> | Date | string | null;
    note?: Prisma.StringNullableFilter<"CourseRevenueShare"> | string | null;
    setById?: Prisma.StringFilter<"CourseRevenueShare"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CourseRevenueShare"> | Date | string;
};
export type CourseRevenueShareCreateWithoutCourseInput = {
    id?: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teacher: Prisma.UserCreateNestedOneWithoutRevenueSharesInput;
};
export type CourseRevenueShareUncheckedCreateWithoutCourseInput = {
    id?: string;
    teacherId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareCreateOrConnectWithoutCourseInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput>;
};
export type CourseRevenueShareCreateManyCourseInputEnvelope = {
    data: Prisma.CourseRevenueShareCreateManyCourseInput | Prisma.CourseRevenueShareCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type CourseRevenueShareUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    update: Prisma.XOR<Prisma.CourseRevenueShareUpdateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.CourseRevenueShareCreateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedCreateWithoutCourseInput>;
};
export type CourseRevenueShareUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateWithoutCourseInput, Prisma.CourseRevenueShareUncheckedUpdateWithoutCourseInput>;
};
export type CourseRevenueShareUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.CourseRevenueShareScalarWhereInput;
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateManyMutationInput, Prisma.CourseRevenueShareUncheckedUpdateManyWithoutCourseInput>;
};
export type CourseRevenueShareCreateManyTeacherInput = {
    id?: string;
    courseId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareUpdateWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevenueSharesNestedInput;
};
export type CourseRevenueShareUncheckedUpdateWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareUncheckedUpdateManyWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareCreateManyCourseInput = {
    id?: string;
    teacherId: string;
    sharePercent: runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    note?: string | null;
    setById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CourseRevenueShareUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacher?: Prisma.UserUpdateOneRequiredWithoutRevenueSharesNestedInput;
};
export type CourseRevenueShareUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    sharePercent?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    setById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseRevenueShareSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    courseId?: boolean;
    teacherId?: boolean;
    sharePercent?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    note?: boolean;
    setById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    teacher?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["courseRevenueShare"]>;
export type CourseRevenueShareSelectScalar = {
    id?: boolean;
    courseId?: boolean;
    teacherId?: boolean;
    sharePercent?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    note?: boolean;
    setById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CourseRevenueShareOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "courseId" | "teacherId" | "sharePercent" | "effectiveFrom" | "effectiveTo" | "note" | "setById" | "createdAt" | "updatedAt", ExtArgs["result"]["courseRevenueShare"]>;
export type CourseRevenueShareInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    teacher?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $CourseRevenueSharePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CourseRevenueShare";
    objects: {
        course: Prisma.$CoursePayload<ExtArgs>;
        teacher: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        courseId: string;
        teacherId: string;
        sharePercent: runtime.Decimal;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        note: string | null;
        setById: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["courseRevenueShare"]>;
    composites: {};
};
export type CourseRevenueShareGetPayload<S extends boolean | null | undefined | CourseRevenueShareDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload, S>;
export type CourseRevenueShareCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CourseRevenueShareFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CourseRevenueShareCountAggregateInputType | true;
};
export interface CourseRevenueShareDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CourseRevenueShare'];
        meta: {
            name: 'CourseRevenueShare';
        };
    };
    /**
     * Find zero or one CourseRevenueShare that matches the filter.
     * @param {CourseRevenueShareFindUniqueArgs} args - Arguments to find a CourseRevenueShare
     * @example
     * // Get one CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CourseRevenueShareFindUniqueArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one CourseRevenueShare that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CourseRevenueShareFindUniqueOrThrowArgs} args - Arguments to find a CourseRevenueShare
     * @example
     * // Get one CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CourseRevenueShareFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CourseRevenueShare that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareFindFirstArgs} args - Arguments to find a CourseRevenueShare
     * @example
     * // Get one CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CourseRevenueShareFindFirstArgs>(args?: Prisma.SelectSubset<T, CourseRevenueShareFindFirstArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CourseRevenueShare that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareFindFirstOrThrowArgs} args - Arguments to find a CourseRevenueShare
     * @example
     * // Get one CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CourseRevenueShareFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CourseRevenueShareFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more CourseRevenueShares that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CourseRevenueShares
     * const courseRevenueShares = await prisma.courseRevenueShare.findMany()
     *
     * // Get first 10 CourseRevenueShares
     * const courseRevenueShares = await prisma.courseRevenueShare.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const courseRevenueShareWithIdOnly = await prisma.courseRevenueShare.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CourseRevenueShareFindManyArgs>(args?: Prisma.SelectSubset<T, CourseRevenueShareFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a CourseRevenueShare.
     * @param {CourseRevenueShareCreateArgs} args - Arguments to create a CourseRevenueShare.
     * @example
     * // Create one CourseRevenueShare
     * const CourseRevenueShare = await prisma.courseRevenueShare.create({
     *   data: {
     *     // ... data to create a CourseRevenueShare
     *   }
     * })
     *
     */
    create<T extends CourseRevenueShareCreateArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareCreateArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many CourseRevenueShares.
     * @param {CourseRevenueShareCreateManyArgs} args - Arguments to create many CourseRevenueShares.
     * @example
     * // Create many CourseRevenueShares
     * const courseRevenueShare = await prisma.courseRevenueShare.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CourseRevenueShareCreateManyArgs>(args?: Prisma.SelectSubset<T, CourseRevenueShareCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a CourseRevenueShare.
     * @param {CourseRevenueShareDeleteArgs} args - Arguments to delete one CourseRevenueShare.
     * @example
     * // Delete one CourseRevenueShare
     * const CourseRevenueShare = await prisma.courseRevenueShare.delete({
     *   where: {
     *     // ... filter to delete one CourseRevenueShare
     *   }
     * })
     *
     */
    delete<T extends CourseRevenueShareDeleteArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareDeleteArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one CourseRevenueShare.
     * @param {CourseRevenueShareUpdateArgs} args - Arguments to update one CourseRevenueShare.
     * @example
     * // Update one CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CourseRevenueShareUpdateArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareUpdateArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more CourseRevenueShares.
     * @param {CourseRevenueShareDeleteManyArgs} args - Arguments to filter CourseRevenueShares to delete.
     * @example
     * // Delete a few CourseRevenueShares
     * const { count } = await prisma.courseRevenueShare.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CourseRevenueShareDeleteManyArgs>(args?: Prisma.SelectSubset<T, CourseRevenueShareDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CourseRevenueShares.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CourseRevenueShares
     * const courseRevenueShare = await prisma.courseRevenueShare.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CourseRevenueShareUpdateManyArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one CourseRevenueShare.
     * @param {CourseRevenueShareUpsertArgs} args - Arguments to update or create a CourseRevenueShare.
     * @example
     * // Update or create a CourseRevenueShare
     * const courseRevenueShare = await prisma.courseRevenueShare.upsert({
     *   create: {
     *     // ... data to create a CourseRevenueShare
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CourseRevenueShare we want to update
     *   }
     * })
     */
    upsert<T extends CourseRevenueShareUpsertArgs>(args: Prisma.SelectSubset<T, CourseRevenueShareUpsertArgs<ExtArgs>>): Prisma.Prisma__CourseRevenueShareClient<runtime.Types.Result.GetResult<Prisma.$CourseRevenueSharePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of CourseRevenueShares.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareCountArgs} args - Arguments to filter CourseRevenueShares to count.
     * @example
     * // Count the number of CourseRevenueShares
     * const count = await prisma.courseRevenueShare.count({
     *   where: {
     *     // ... the filter for the CourseRevenueShares we want to count
     *   }
     * })
    **/
    count<T extends CourseRevenueShareCountArgs>(args?: Prisma.Subset<T, CourseRevenueShareCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CourseRevenueShareCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a CourseRevenueShare.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CourseRevenueShareAggregateArgs>(args: Prisma.Subset<T, CourseRevenueShareAggregateArgs>): Prisma.PrismaPromise<GetCourseRevenueShareAggregateType<T>>;
    /**
     * Group by CourseRevenueShare.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseRevenueShareGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CourseRevenueShareGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CourseRevenueShareGroupByArgs['orderBy'];
    } : {
        orderBy?: CourseRevenueShareGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CourseRevenueShareGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourseRevenueShareGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the CourseRevenueShare model
     */
    readonly fields: CourseRevenueShareFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for CourseRevenueShare.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CourseRevenueShareClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    teacher<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the CourseRevenueShare model
 */
export interface CourseRevenueShareFieldRefs {
    readonly id: Prisma.FieldRef<"CourseRevenueShare", 'String'>;
    readonly courseId: Prisma.FieldRef<"CourseRevenueShare", 'String'>;
    readonly teacherId: Prisma.FieldRef<"CourseRevenueShare", 'String'>;
    readonly sharePercent: Prisma.FieldRef<"CourseRevenueShare", 'Decimal'>;
    readonly effectiveFrom: Prisma.FieldRef<"CourseRevenueShare", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"CourseRevenueShare", 'DateTime'>;
    readonly note: Prisma.FieldRef<"CourseRevenueShare", 'String'>;
    readonly setById: Prisma.FieldRef<"CourseRevenueShare", 'String'>;
    readonly createdAt: Prisma.FieldRef<"CourseRevenueShare", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"CourseRevenueShare", 'DateTime'>;
}
/**
 * CourseRevenueShare findUnique
 */
export type CourseRevenueShareFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CourseRevenueShare to fetch.
     */
    where: Prisma.CourseRevenueShareWhereUniqueInput;
};
/**
 * CourseRevenueShare findUniqueOrThrow
 */
export type CourseRevenueShareFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CourseRevenueShare to fetch.
     */
    where: Prisma.CourseRevenueShareWhereUniqueInput;
};
/**
 * CourseRevenueShare findFirst
 */
export type CourseRevenueShareFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CourseRevenueShare to fetch.
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseRevenueShares to fetch.
     */
    orderBy?: Prisma.CourseRevenueShareOrderByWithRelationInput | Prisma.CourseRevenueShareOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CourseRevenueShares.
     */
    cursor?: Prisma.CourseRevenueShareWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseRevenueShares from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseRevenueShares.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseRevenueShares.
     */
    distinct?: Prisma.CourseRevenueShareScalarFieldEnum | Prisma.CourseRevenueShareScalarFieldEnum[];
};
/**
 * CourseRevenueShare findFirstOrThrow
 */
export type CourseRevenueShareFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CourseRevenueShare to fetch.
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseRevenueShares to fetch.
     */
    orderBy?: Prisma.CourseRevenueShareOrderByWithRelationInput | Prisma.CourseRevenueShareOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CourseRevenueShares.
     */
    cursor?: Prisma.CourseRevenueShareWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseRevenueShares from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseRevenueShares.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseRevenueShares.
     */
    distinct?: Prisma.CourseRevenueShareScalarFieldEnum | Prisma.CourseRevenueShareScalarFieldEnum[];
};
/**
 * CourseRevenueShare findMany
 */
export type CourseRevenueShareFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which CourseRevenueShares to fetch.
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseRevenueShares to fetch.
     */
    orderBy?: Prisma.CourseRevenueShareOrderByWithRelationInput | Prisma.CourseRevenueShareOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing CourseRevenueShares.
     */
    cursor?: Prisma.CourseRevenueShareWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseRevenueShares from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseRevenueShares.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseRevenueShares.
     */
    distinct?: Prisma.CourseRevenueShareScalarFieldEnum | Prisma.CourseRevenueShareScalarFieldEnum[];
};
/**
 * CourseRevenueShare create
 */
export type CourseRevenueShareCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a CourseRevenueShare.
     */
    data: Prisma.XOR<Prisma.CourseRevenueShareCreateInput, Prisma.CourseRevenueShareUncheckedCreateInput>;
};
/**
 * CourseRevenueShare createMany
 */
export type CourseRevenueShareCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many CourseRevenueShares.
     */
    data: Prisma.CourseRevenueShareCreateManyInput | Prisma.CourseRevenueShareCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CourseRevenueShare update
 */
export type CourseRevenueShareUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a CourseRevenueShare.
     */
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateInput, Prisma.CourseRevenueShareUncheckedUpdateInput>;
    /**
     * Choose, which CourseRevenueShare to update.
     */
    where: Prisma.CourseRevenueShareWhereUniqueInput;
};
/**
 * CourseRevenueShare updateMany
 */
export type CourseRevenueShareUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update CourseRevenueShares.
     */
    data: Prisma.XOR<Prisma.CourseRevenueShareUpdateManyMutationInput, Prisma.CourseRevenueShareUncheckedUpdateManyInput>;
    /**
     * Filter which CourseRevenueShares to update
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * Limit how many CourseRevenueShares to update.
     */
    limit?: number;
};
/**
 * CourseRevenueShare upsert
 */
export type CourseRevenueShareUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the CourseRevenueShare to update in case it exists.
     */
    where: Prisma.CourseRevenueShareWhereUniqueInput;
    /**
     * In case the CourseRevenueShare found by the `where` argument doesn't exist, create a new CourseRevenueShare with this data.
     */
    create: Prisma.XOR<Prisma.CourseRevenueShareCreateInput, Prisma.CourseRevenueShareUncheckedCreateInput>;
    /**
     * In case the CourseRevenueShare was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CourseRevenueShareUpdateInput, Prisma.CourseRevenueShareUncheckedUpdateInput>;
};
/**
 * CourseRevenueShare delete
 */
export type CourseRevenueShareDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which CourseRevenueShare to delete.
     */
    where: Prisma.CourseRevenueShareWhereUniqueInput;
};
/**
 * CourseRevenueShare deleteMany
 */
export type CourseRevenueShareDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CourseRevenueShares to delete
     */
    where?: Prisma.CourseRevenueShareWhereInput;
    /**
     * Limit how many CourseRevenueShares to delete.
     */
    limit?: number;
};
/**
 * CourseRevenueShare without action
 */
export type CourseRevenueShareDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
