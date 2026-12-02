import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model TeacherEarning
 * Immutable earnings ledger per teacher. SALE rows are written by trigger when
 * an order becomes PAID, REVERSAL rows when a refund completes. Corrections
 * are ADJUSTMENT rows (manual, with a note).
 */
export type TeacherEarningModel = runtime.Types.Result.DefaultSelection<Prisma.$TeacherEarningPayload>;
export type AggregateTeacherEarning = {
    _count: TeacherEarningCountAggregateOutputType | null;
    _avg: TeacherEarningAvgAggregateOutputType | null;
    _sum: TeacherEarningSumAggregateOutputType | null;
    _min: TeacherEarningMinAggregateOutputType | null;
    _max: TeacherEarningMaxAggregateOutputType | null;
};
export type TeacherEarningAvgAggregateOutputType = {
    baseAmount: runtime.Decimal | null;
    sharePercent: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type TeacherEarningSumAggregateOutputType = {
    baseAmount: runtime.Decimal | null;
    sharePercent: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type TeacherEarningMinAggregateOutputType = {
    id: string | null;
    teacherId: string | null;
    courseId: string | null;
    orderId: string | null;
    refundId: string | null;
    entryType: $Enums.EarningType | null;
    baseAmount: runtime.Decimal | null;
    sharePercent: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    note: string | null;
    createdById: string | null;
    saleGuard: boolean | null;
    createdAt: Date | null;
};
export type TeacherEarningMaxAggregateOutputType = {
    id: string | null;
    teacherId: string | null;
    courseId: string | null;
    orderId: string | null;
    refundId: string | null;
    entryType: $Enums.EarningType | null;
    baseAmount: runtime.Decimal | null;
    sharePercent: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    note: string | null;
    createdById: string | null;
    saleGuard: boolean | null;
    createdAt: Date | null;
};
export type TeacherEarningCountAggregateOutputType = {
    id: number;
    teacherId: number;
    courseId: number;
    orderId: number;
    refundId: number;
    entryType: number;
    baseAmount: number;
    sharePercent: number;
    amount: number;
    note: number;
    createdById: number;
    saleGuard: number;
    createdAt: number;
    _all: number;
};
export type TeacherEarningAvgAggregateInputType = {
    baseAmount?: true;
    sharePercent?: true;
    amount?: true;
};
export type TeacherEarningSumAggregateInputType = {
    baseAmount?: true;
    sharePercent?: true;
    amount?: true;
};
export type TeacherEarningMinAggregateInputType = {
    id?: true;
    teacherId?: true;
    courseId?: true;
    orderId?: true;
    refundId?: true;
    entryType?: true;
    baseAmount?: true;
    sharePercent?: true;
    amount?: true;
    note?: true;
    createdById?: true;
    saleGuard?: true;
    createdAt?: true;
};
export type TeacherEarningMaxAggregateInputType = {
    id?: true;
    teacherId?: true;
    courseId?: true;
    orderId?: true;
    refundId?: true;
    entryType?: true;
    baseAmount?: true;
    sharePercent?: true;
    amount?: true;
    note?: true;
    createdById?: true;
    saleGuard?: true;
    createdAt?: true;
};
export type TeacherEarningCountAggregateInputType = {
    id?: true;
    teacherId?: true;
    courseId?: true;
    orderId?: true;
    refundId?: true;
    entryType?: true;
    baseAmount?: true;
    sharePercent?: true;
    amount?: true;
    note?: true;
    createdById?: true;
    saleGuard?: true;
    createdAt?: true;
    _all?: true;
};
export type TeacherEarningAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeacherEarning to aggregate.
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeacherEarnings to fetch.
     */
    orderBy?: Prisma.TeacherEarningOrderByWithRelationInput | Prisma.TeacherEarningOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TeacherEarningWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeacherEarnings from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeacherEarnings.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TeacherEarnings
    **/
    _count?: true | TeacherEarningCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TeacherEarningAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TeacherEarningSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TeacherEarningMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TeacherEarningMaxAggregateInputType;
};
export type GetTeacherEarningAggregateType<T extends TeacherEarningAggregateArgs> = {
    [P in keyof T & keyof AggregateTeacherEarning]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeacherEarning[P]> : Prisma.GetScalarType<T[P], AggregateTeacherEarning[P]>;
};
export type TeacherEarningGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherEarningWhereInput;
    orderBy?: Prisma.TeacherEarningOrderByWithAggregationInput | Prisma.TeacherEarningOrderByWithAggregationInput[];
    by: Prisma.TeacherEarningScalarFieldEnum[] | Prisma.TeacherEarningScalarFieldEnum;
    having?: Prisma.TeacherEarningScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeacherEarningCountAggregateInputType | true;
    _avg?: TeacherEarningAvgAggregateInputType;
    _sum?: TeacherEarningSumAggregateInputType;
    _min?: TeacherEarningMinAggregateInputType;
    _max?: TeacherEarningMaxAggregateInputType;
};
export type TeacherEarningGroupByOutputType = {
    id: string;
    teacherId: string;
    courseId: string;
    orderId: string | null;
    refundId: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal;
    sharePercent: runtime.Decimal | null;
    amount: runtime.Decimal;
    note: string | null;
    createdById: string | null;
    saleGuard: boolean | null;
    createdAt: Date;
    _count: TeacherEarningCountAggregateOutputType | null;
    _avg: TeacherEarningAvgAggregateOutputType | null;
    _sum: TeacherEarningSumAggregateOutputType | null;
    _min: TeacherEarningMinAggregateOutputType | null;
    _max: TeacherEarningMaxAggregateOutputType | null;
};
export type GetTeacherEarningGroupByPayload<T extends TeacherEarningGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeacherEarningGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeacherEarningGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeacherEarningGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeacherEarningGroupByOutputType[P]>;
}>>;
export type TeacherEarningWhereInput = {
    AND?: Prisma.TeacherEarningWhereInput | Prisma.TeacherEarningWhereInput[];
    OR?: Prisma.TeacherEarningWhereInput[];
    NOT?: Prisma.TeacherEarningWhereInput | Prisma.TeacherEarningWhereInput[];
    id?: Prisma.StringFilter<"TeacherEarning"> | string;
    teacherId?: Prisma.StringFilter<"TeacherEarning"> | string;
    courseId?: Prisma.StringFilter<"TeacherEarning"> | string;
    orderId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    refundId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    entryType?: Prisma.EnumEarningTypeFilter<"TeacherEarning"> | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.DecimalNullableFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    createdById?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    saleGuard?: Prisma.BoolNullableFilter<"TeacherEarning"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"TeacherEarning"> | Date | string;
    teacher?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    order?: Prisma.XOR<Prisma.OrderNullableScalarRelationFilter, Prisma.OrderWhereInput> | null;
    refund?: Prisma.XOR<Prisma.RefundNullableScalarRelationFilter, Prisma.RefundWhereInput> | null;
};
export type TeacherEarningOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundId?: Prisma.SortOrderInput | Prisma.SortOrder;
    entryType?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    saleGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    teacher?: Prisma.UserOrderByWithRelationInput;
    course?: Prisma.CourseOrderByWithRelationInput;
    order?: Prisma.OrderOrderByWithRelationInput;
    refund?: Prisma.RefundOrderByWithRelationInput;
    _relevance?: Prisma.TeacherEarningOrderByRelevanceInput;
};
export type TeacherEarningWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    orderId_teacherId_saleGuard?: Prisma.TeacherEarningOrderIdTeacherIdSaleGuardCompoundUniqueInput;
    refundId_teacherId?: Prisma.TeacherEarningRefundIdTeacherIdCompoundUniqueInput;
    AND?: Prisma.TeacherEarningWhereInput | Prisma.TeacherEarningWhereInput[];
    OR?: Prisma.TeacherEarningWhereInput[];
    NOT?: Prisma.TeacherEarningWhereInput | Prisma.TeacherEarningWhereInput[];
    teacherId?: Prisma.StringFilter<"TeacherEarning"> | string;
    courseId?: Prisma.StringFilter<"TeacherEarning"> | string;
    orderId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    refundId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    entryType?: Prisma.EnumEarningTypeFilter<"TeacherEarning"> | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.DecimalNullableFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    createdById?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    saleGuard?: Prisma.BoolNullableFilter<"TeacherEarning"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"TeacherEarning"> | Date | string;
    teacher?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    order?: Prisma.XOR<Prisma.OrderNullableScalarRelationFilter, Prisma.OrderWhereInput> | null;
    refund?: Prisma.XOR<Prisma.RefundNullableScalarRelationFilter, Prisma.RefundWhereInput> | null;
}, "id" | "orderId_teacherId_saleGuard" | "refundId_teacherId">;
export type TeacherEarningOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundId?: Prisma.SortOrderInput | Prisma.SortOrder;
    entryType?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrderInput | Prisma.SortOrder;
    saleGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.TeacherEarningCountOrderByAggregateInput;
    _avg?: Prisma.TeacherEarningAvgOrderByAggregateInput;
    _max?: Prisma.TeacherEarningMaxOrderByAggregateInput;
    _min?: Prisma.TeacherEarningMinOrderByAggregateInput;
    _sum?: Prisma.TeacherEarningSumOrderByAggregateInput;
};
export type TeacherEarningScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeacherEarningScalarWhereWithAggregatesInput | Prisma.TeacherEarningScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeacherEarningScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeacherEarningScalarWhereWithAggregatesInput | Prisma.TeacherEarningScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"TeacherEarning"> | string;
    teacherId?: Prisma.StringWithAggregatesFilter<"TeacherEarning"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"TeacherEarning"> | string;
    orderId?: Prisma.StringNullableWithAggregatesFilter<"TeacherEarning"> | string | null;
    refundId?: Prisma.StringNullableWithAggregatesFilter<"TeacherEarning"> | string | null;
    entryType?: Prisma.EnumEarningTypeWithAggregatesFilter<"TeacherEarning"> | $Enums.EarningType;
    baseAmount?: Prisma.DecimalWithAggregatesFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.DecimalNullableWithAggregatesFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalWithAggregatesFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.StringNullableWithAggregatesFilter<"TeacherEarning"> | string | null;
    createdById?: Prisma.StringNullableWithAggregatesFilter<"TeacherEarning"> | string | null;
    saleGuard?: Prisma.BoolNullableWithAggregatesFilter<"TeacherEarning"> | boolean | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"TeacherEarning"> | Date | string;
};
export type TeacherEarningCreateInput = {
    id?: string;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
    teacher: Prisma.UserCreateNestedOneWithoutEarningsInput;
    course: Prisma.CourseCreateNestedOneWithoutEarningsInput;
    order?: Prisma.OrderCreateNestedOneWithoutEarningsInput;
    refund?: Prisma.RefundCreateNestedOneWithoutEarningsInput;
};
export type TeacherEarningUncheckedCreateInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacher?: Prisma.UserUpdateOneRequiredWithoutEarningsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutEarningsNestedInput;
    order?: Prisma.OrderUpdateOneWithoutEarningsNestedInput;
    refund?: Prisma.RefundUpdateOneWithoutEarningsNestedInput;
};
export type TeacherEarningUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningCreateManyInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningListRelationFilter = {
    every?: Prisma.TeacherEarningWhereInput;
    some?: Prisma.TeacherEarningWhereInput;
    none?: Prisma.TeacherEarningWhereInput;
};
export type TeacherEarningOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeacherEarningOrderByRelevanceInput = {
    fields: Prisma.TeacherEarningOrderByRelevanceFieldEnum | Prisma.TeacherEarningOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type TeacherEarningOrderIdTeacherIdSaleGuardCompoundUniqueInput = {
    orderId: string;
    teacherId: string;
    saleGuard: boolean;
};
export type TeacherEarningRefundIdTeacherIdCompoundUniqueInput = {
    refundId: string;
    teacherId: string;
};
export type TeacherEarningCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    entryType?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    saleGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TeacherEarningAvgOrderByAggregateInput = {
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type TeacherEarningMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    entryType?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    saleGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TeacherEarningMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    entryType?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    saleGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TeacherEarningSumOrderByAggregateInput = {
    baseAmount?: Prisma.SortOrder;
    sharePercent?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type TeacherEarningCreateNestedManyWithoutTeacherInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput> | Prisma.TeacherEarningCreateWithoutTeacherInput[] | Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput | Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput[];
    createMany?: Prisma.TeacherEarningCreateManyTeacherInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUncheckedCreateNestedManyWithoutTeacherInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput> | Prisma.TeacherEarningCreateWithoutTeacherInput[] | Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput | Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput[];
    createMany?: Prisma.TeacherEarningCreateManyTeacherInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUpdateManyWithoutTeacherNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput> | Prisma.TeacherEarningCreateWithoutTeacherInput[] | Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput | Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutTeacherInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutTeacherInput[];
    createMany?: Prisma.TeacherEarningCreateManyTeacherInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutTeacherInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutTeacherInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutTeacherInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutTeacherInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningUncheckedUpdateManyWithoutTeacherNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput> | Prisma.TeacherEarningCreateWithoutTeacherInput[] | Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput | Prisma.TeacherEarningCreateOrConnectWithoutTeacherInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutTeacherInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutTeacherInput[];
    createMany?: Prisma.TeacherEarningCreateManyTeacherInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutTeacherInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutTeacherInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutTeacherInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutTeacherInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput> | Prisma.TeacherEarningCreateWithoutCourseInput[] | Prisma.TeacherEarningUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutCourseInput | Prisma.TeacherEarningCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.TeacherEarningCreateManyCourseInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput> | Prisma.TeacherEarningCreateWithoutCourseInput[] | Prisma.TeacherEarningUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutCourseInput | Prisma.TeacherEarningCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.TeacherEarningCreateManyCourseInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput> | Prisma.TeacherEarningCreateWithoutCourseInput[] | Prisma.TeacherEarningUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutCourseInput | Prisma.TeacherEarningCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutCourseInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.TeacherEarningCreateManyCourseInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutCourseInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutCourseInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput> | Prisma.TeacherEarningCreateWithoutCourseInput[] | Prisma.TeacherEarningUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutCourseInput | Prisma.TeacherEarningCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutCourseInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.TeacherEarningCreateManyCourseInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutCourseInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutCourseInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput> | Prisma.TeacherEarningCreateWithoutOrderInput[] | Prisma.TeacherEarningUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutOrderInput | Prisma.TeacherEarningCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.TeacherEarningCreateManyOrderInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput> | Prisma.TeacherEarningCreateWithoutOrderInput[] | Prisma.TeacherEarningUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutOrderInput | Prisma.TeacherEarningCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.TeacherEarningCreateManyOrderInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput> | Prisma.TeacherEarningCreateWithoutOrderInput[] | Prisma.TeacherEarningUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutOrderInput | Prisma.TeacherEarningCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutOrderInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.TeacherEarningCreateManyOrderInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutOrderInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutOrderInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput> | Prisma.TeacherEarningCreateWithoutOrderInput[] | Prisma.TeacherEarningUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutOrderInput | Prisma.TeacherEarningCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutOrderInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.TeacherEarningCreateManyOrderInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutOrderInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutOrderInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningCreateNestedManyWithoutRefundInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput> | Prisma.TeacherEarningCreateWithoutRefundInput[] | Prisma.TeacherEarningUncheckedCreateWithoutRefundInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutRefundInput | Prisma.TeacherEarningCreateOrConnectWithoutRefundInput[];
    createMany?: Prisma.TeacherEarningCreateManyRefundInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUncheckedCreateNestedManyWithoutRefundInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput> | Prisma.TeacherEarningCreateWithoutRefundInput[] | Prisma.TeacherEarningUncheckedCreateWithoutRefundInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutRefundInput | Prisma.TeacherEarningCreateOrConnectWithoutRefundInput[];
    createMany?: Prisma.TeacherEarningCreateManyRefundInputEnvelope;
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
};
export type TeacherEarningUpdateManyWithoutRefundNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput> | Prisma.TeacherEarningCreateWithoutRefundInput[] | Prisma.TeacherEarningUncheckedCreateWithoutRefundInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutRefundInput | Prisma.TeacherEarningCreateOrConnectWithoutRefundInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutRefundInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutRefundInput[];
    createMany?: Prisma.TeacherEarningCreateManyRefundInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutRefundInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutRefundInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutRefundInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutRefundInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type TeacherEarningUncheckedUpdateManyWithoutRefundNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput> | Prisma.TeacherEarningCreateWithoutRefundInput[] | Prisma.TeacherEarningUncheckedCreateWithoutRefundInput[];
    connectOrCreate?: Prisma.TeacherEarningCreateOrConnectWithoutRefundInput | Prisma.TeacherEarningCreateOrConnectWithoutRefundInput[];
    upsert?: Prisma.TeacherEarningUpsertWithWhereUniqueWithoutRefundInput | Prisma.TeacherEarningUpsertWithWhereUniqueWithoutRefundInput[];
    createMany?: Prisma.TeacherEarningCreateManyRefundInputEnvelope;
    set?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    disconnect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    delete?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    connect?: Prisma.TeacherEarningWhereUniqueInput | Prisma.TeacherEarningWhereUniqueInput[];
    update?: Prisma.TeacherEarningUpdateWithWhereUniqueWithoutRefundInput | Prisma.TeacherEarningUpdateWithWhereUniqueWithoutRefundInput[];
    updateMany?: Prisma.TeacherEarningUpdateManyWithWhereWithoutRefundInput | Prisma.TeacherEarningUpdateManyWithWhereWithoutRefundInput[];
    deleteMany?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
};
export type EnumEarningTypeFieldUpdateOperationsInput = {
    set?: $Enums.EarningType;
};
export type TeacherEarningCreateWithoutTeacherInput = {
    id?: string;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutEarningsInput;
    order?: Prisma.OrderCreateNestedOneWithoutEarningsInput;
    refund?: Prisma.RefundCreateNestedOneWithoutEarningsInput;
};
export type TeacherEarningUncheckedCreateWithoutTeacherInput = {
    id?: string;
    courseId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningCreateOrConnectWithoutTeacherInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput>;
};
export type TeacherEarningCreateManyTeacherInputEnvelope = {
    data: Prisma.TeacherEarningCreateManyTeacherInput | Prisma.TeacherEarningCreateManyTeacherInput[];
    skipDuplicates?: boolean;
};
export type TeacherEarningUpsertWithWhereUniqueWithoutTeacherInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutTeacherInput, Prisma.TeacherEarningUncheckedUpdateWithoutTeacherInput>;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutTeacherInput, Prisma.TeacherEarningUncheckedCreateWithoutTeacherInput>;
};
export type TeacherEarningUpdateWithWhereUniqueWithoutTeacherInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutTeacherInput, Prisma.TeacherEarningUncheckedUpdateWithoutTeacherInput>;
};
export type TeacherEarningUpdateManyWithWhereWithoutTeacherInput = {
    where: Prisma.TeacherEarningScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateManyMutationInput, Prisma.TeacherEarningUncheckedUpdateManyWithoutTeacherInput>;
};
export type TeacherEarningScalarWhereInput = {
    AND?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
    OR?: Prisma.TeacherEarningScalarWhereInput[];
    NOT?: Prisma.TeacherEarningScalarWhereInput | Prisma.TeacherEarningScalarWhereInput[];
    id?: Prisma.StringFilter<"TeacherEarning"> | string;
    teacherId?: Prisma.StringFilter<"TeacherEarning"> | string;
    courseId?: Prisma.StringFilter<"TeacherEarning"> | string;
    orderId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    refundId?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    entryType?: Prisma.EnumEarningTypeFilter<"TeacherEarning"> | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.DecimalNullableFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"TeacherEarning"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    createdById?: Prisma.StringNullableFilter<"TeacherEarning"> | string | null;
    saleGuard?: Prisma.BoolNullableFilter<"TeacherEarning"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"TeacherEarning"> | Date | string;
};
export type TeacherEarningCreateWithoutCourseInput = {
    id?: string;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
    teacher: Prisma.UserCreateNestedOneWithoutEarningsInput;
    order?: Prisma.OrderCreateNestedOneWithoutEarningsInput;
    refund?: Prisma.RefundCreateNestedOneWithoutEarningsInput;
};
export type TeacherEarningUncheckedCreateWithoutCourseInput = {
    id?: string;
    teacherId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningCreateOrConnectWithoutCourseInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput>;
};
export type TeacherEarningCreateManyCourseInputEnvelope = {
    data: Prisma.TeacherEarningCreateManyCourseInput | Prisma.TeacherEarningCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type TeacherEarningUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutCourseInput, Prisma.TeacherEarningUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutCourseInput, Prisma.TeacherEarningUncheckedCreateWithoutCourseInput>;
};
export type TeacherEarningUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutCourseInput, Prisma.TeacherEarningUncheckedUpdateWithoutCourseInput>;
};
export type TeacherEarningUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.TeacherEarningScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateManyMutationInput, Prisma.TeacherEarningUncheckedUpdateManyWithoutCourseInput>;
};
export type TeacherEarningCreateWithoutOrderInput = {
    id?: string;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
    teacher: Prisma.UserCreateNestedOneWithoutEarningsInput;
    course: Prisma.CourseCreateNestedOneWithoutEarningsInput;
    refund?: Prisma.RefundCreateNestedOneWithoutEarningsInput;
};
export type TeacherEarningUncheckedCreateWithoutOrderInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningCreateOrConnectWithoutOrderInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput>;
};
export type TeacherEarningCreateManyOrderInputEnvelope = {
    data: Prisma.TeacherEarningCreateManyOrderInput | Prisma.TeacherEarningCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type TeacherEarningUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutOrderInput, Prisma.TeacherEarningUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutOrderInput, Prisma.TeacherEarningUncheckedCreateWithoutOrderInput>;
};
export type TeacherEarningUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutOrderInput, Prisma.TeacherEarningUncheckedUpdateWithoutOrderInput>;
};
export type TeacherEarningUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.TeacherEarningScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateManyMutationInput, Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderInput>;
};
export type TeacherEarningCreateWithoutRefundInput = {
    id?: string;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
    teacher: Prisma.UserCreateNestedOneWithoutEarningsInput;
    course: Prisma.CourseCreateNestedOneWithoutEarningsInput;
    order?: Prisma.OrderCreateNestedOneWithoutEarningsInput;
};
export type TeacherEarningUncheckedCreateWithoutRefundInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    orderId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningCreateOrConnectWithoutRefundInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput>;
};
export type TeacherEarningCreateManyRefundInputEnvelope = {
    data: Prisma.TeacherEarningCreateManyRefundInput | Prisma.TeacherEarningCreateManyRefundInput[];
    skipDuplicates?: boolean;
};
export type TeacherEarningUpsertWithWhereUniqueWithoutRefundInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutRefundInput, Prisma.TeacherEarningUncheckedUpdateWithoutRefundInput>;
    create: Prisma.XOR<Prisma.TeacherEarningCreateWithoutRefundInput, Prisma.TeacherEarningUncheckedCreateWithoutRefundInput>;
};
export type TeacherEarningUpdateWithWhereUniqueWithoutRefundInput = {
    where: Prisma.TeacherEarningWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateWithoutRefundInput, Prisma.TeacherEarningUncheckedUpdateWithoutRefundInput>;
};
export type TeacherEarningUpdateManyWithWhereWithoutRefundInput = {
    where: Prisma.TeacherEarningScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherEarningUpdateManyMutationInput, Prisma.TeacherEarningUncheckedUpdateManyWithoutRefundInput>;
};
export type TeacherEarningCreateManyTeacherInput = {
    id?: string;
    courseId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutEarningsNestedInput;
    order?: Prisma.OrderUpdateOneWithoutEarningsNestedInput;
    refund?: Prisma.RefundUpdateOneWithoutEarningsNestedInput;
};
export type TeacherEarningUncheckedUpdateWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningUncheckedUpdateManyWithoutTeacherInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningCreateManyCourseInput = {
    id?: string;
    teacherId: string;
    orderId?: string | null;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacher?: Prisma.UserUpdateOneRequiredWithoutEarningsNestedInput;
    order?: Prisma.OrderUpdateOneWithoutEarningsNestedInput;
    refund?: Prisma.RefundUpdateOneWithoutEarningsNestedInput;
};
export type TeacherEarningUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningCreateManyOrderInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    refundId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacher?: Prisma.UserUpdateOneRequiredWithoutEarningsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutEarningsNestedInput;
    refund?: Prisma.RefundUpdateOneWithoutEarningsNestedInput;
};
export type TeacherEarningUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningCreateManyRefundInput = {
    id?: string;
    teacherId: string;
    courseId: string;
    orderId?: string | null;
    entryType: $Enums.EarningType;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: string | null;
    createdById?: string | null;
    saleGuard?: boolean | null;
    createdAt?: Date | string;
};
export type TeacherEarningUpdateWithoutRefundInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacher?: Prisma.UserUpdateOneRequiredWithoutEarningsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutEarningsNestedInput;
    order?: Prisma.OrderUpdateOneWithoutEarningsNestedInput;
};
export type TeacherEarningUncheckedUpdateWithoutRefundInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningUncheckedUpdateManyWithoutRefundInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entryType?: Prisma.EnumEarningTypeFieldUpdateOperationsInput | $Enums.EarningType;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    sharePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    saleGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherEarningSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teacherId?: boolean;
    courseId?: boolean;
    orderId?: boolean;
    refundId?: boolean;
    entryType?: boolean;
    baseAmount?: boolean;
    sharePercent?: boolean;
    amount?: boolean;
    note?: boolean;
    createdById?: boolean;
    saleGuard?: boolean;
    createdAt?: boolean;
    teacher?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    order?: boolean | Prisma.TeacherEarning$orderArgs<ExtArgs>;
    refund?: boolean | Prisma.TeacherEarning$refundArgs<ExtArgs>;
}, ExtArgs["result"]["teacherEarning"]>;
export type TeacherEarningSelectScalar = {
    id?: boolean;
    teacherId?: boolean;
    courseId?: boolean;
    orderId?: boolean;
    refundId?: boolean;
    entryType?: boolean;
    baseAmount?: boolean;
    sharePercent?: boolean;
    amount?: boolean;
    note?: boolean;
    createdById?: boolean;
    saleGuard?: boolean;
    createdAt?: boolean;
};
export type TeacherEarningOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "teacherId" | "courseId" | "orderId" | "refundId" | "entryType" | "baseAmount" | "sharePercent" | "amount" | "note" | "createdById" | "saleGuard" | "createdAt", ExtArgs["result"]["teacherEarning"]>;
export type TeacherEarningInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teacher?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    order?: boolean | Prisma.TeacherEarning$orderArgs<ExtArgs>;
    refund?: boolean | Prisma.TeacherEarning$refundArgs<ExtArgs>;
};
export type $TeacherEarningPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TeacherEarning";
    objects: {
        teacher: Prisma.$UserPayload<ExtArgs>;
        course: Prisma.$CoursePayload<ExtArgs>;
        order: Prisma.$OrderPayload<ExtArgs> | null;
        refund: Prisma.$RefundPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        teacherId: string;
        courseId: string;
        orderId: string | null;
        refundId: string | null;
        entryType: $Enums.EarningType;
        /**
         * Amount the share was computed on (order total for SALE).
         */
        baseAmount: runtime.Decimal;
        sharePercent: runtime.Decimal | null;
        /**
         * Signed: SALE > 0, REVERSAL < 0, ADJUSTMENT either.
         */
        amount: runtime.Decimal;
        note: string | null;
        createdById: string | null;
        /**
         * 1 for SALE rows → one SALE per order per teacher (retry-safe).
         */
        saleGuard: boolean | null;
        createdAt: Date;
    }, ExtArgs["result"]["teacherEarning"]>;
    composites: {};
};
export type TeacherEarningGetPayload<S extends boolean | null | undefined | TeacherEarningDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload, S>;
export type TeacherEarningCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeacherEarningFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeacherEarningCountAggregateInputType | true;
};
export interface TeacherEarningDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TeacherEarning'];
        meta: {
            name: 'TeacherEarning';
        };
    };
    /**
     * Find zero or one TeacherEarning that matches the filter.
     * @param {TeacherEarningFindUniqueArgs} args - Arguments to find a TeacherEarning
     * @example
     * // Get one TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeacherEarningFindUniqueArgs>(args: Prisma.SelectSubset<T, TeacherEarningFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TeacherEarning that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeacherEarningFindUniqueOrThrowArgs} args - Arguments to find a TeacherEarning
     * @example
     * // Get one TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeacherEarningFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeacherEarningFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeacherEarning that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningFindFirstArgs} args - Arguments to find a TeacherEarning
     * @example
     * // Get one TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeacherEarningFindFirstArgs>(args?: Prisma.SelectSubset<T, TeacherEarningFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeacherEarning that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningFindFirstOrThrowArgs} args - Arguments to find a TeacherEarning
     * @example
     * // Get one TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeacherEarningFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeacherEarningFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TeacherEarnings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeacherEarnings
     * const teacherEarnings = await prisma.teacherEarning.findMany()
     *
     * // Get first 10 TeacherEarnings
     * const teacherEarnings = await prisma.teacherEarning.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const teacherEarningWithIdOnly = await prisma.teacherEarning.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TeacherEarningFindManyArgs>(args?: Prisma.SelectSubset<T, TeacherEarningFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TeacherEarning.
     * @param {TeacherEarningCreateArgs} args - Arguments to create a TeacherEarning.
     * @example
     * // Create one TeacherEarning
     * const TeacherEarning = await prisma.teacherEarning.create({
     *   data: {
     *     // ... data to create a TeacherEarning
     *   }
     * })
     *
     */
    create<T extends TeacherEarningCreateArgs>(args: Prisma.SelectSubset<T, TeacherEarningCreateArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TeacherEarnings.
     * @param {TeacherEarningCreateManyArgs} args - Arguments to create many TeacherEarnings.
     * @example
     * // Create many TeacherEarnings
     * const teacherEarning = await prisma.teacherEarning.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TeacherEarningCreateManyArgs>(args?: Prisma.SelectSubset<T, TeacherEarningCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a TeacherEarning.
     * @param {TeacherEarningDeleteArgs} args - Arguments to delete one TeacherEarning.
     * @example
     * // Delete one TeacherEarning
     * const TeacherEarning = await prisma.teacherEarning.delete({
     *   where: {
     *     // ... filter to delete one TeacherEarning
     *   }
     * })
     *
     */
    delete<T extends TeacherEarningDeleteArgs>(args: Prisma.SelectSubset<T, TeacherEarningDeleteArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TeacherEarning.
     * @param {TeacherEarningUpdateArgs} args - Arguments to update one TeacherEarning.
     * @example
     * // Update one TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TeacherEarningUpdateArgs>(args: Prisma.SelectSubset<T, TeacherEarningUpdateArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TeacherEarnings.
     * @param {TeacherEarningDeleteManyArgs} args - Arguments to filter TeacherEarnings to delete.
     * @example
     * // Delete a few TeacherEarnings
     * const { count } = await prisma.teacherEarning.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TeacherEarningDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeacherEarningDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TeacherEarnings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeacherEarnings
     * const teacherEarning = await prisma.teacherEarning.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TeacherEarningUpdateManyArgs>(args: Prisma.SelectSubset<T, TeacherEarningUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one TeacherEarning.
     * @param {TeacherEarningUpsertArgs} args - Arguments to update or create a TeacherEarning.
     * @example
     * // Update or create a TeacherEarning
     * const teacherEarning = await prisma.teacherEarning.upsert({
     *   create: {
     *     // ... data to create a TeacherEarning
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeacherEarning we want to update
     *   }
     * })
     */
    upsert<T extends TeacherEarningUpsertArgs>(args: Prisma.SelectSubset<T, TeacherEarningUpsertArgs<ExtArgs>>): Prisma.Prisma__TeacherEarningClient<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TeacherEarnings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningCountArgs} args - Arguments to filter TeacherEarnings to count.
     * @example
     * // Count the number of TeacherEarnings
     * const count = await prisma.teacherEarning.count({
     *   where: {
     *     // ... the filter for the TeacherEarnings we want to count
     *   }
     * })
    **/
    count<T extends TeacherEarningCountArgs>(args?: Prisma.Subset<T, TeacherEarningCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeacherEarningCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TeacherEarning.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeacherEarningAggregateArgs>(args: Prisma.Subset<T, TeacherEarningAggregateArgs>): Prisma.PrismaPromise<GetTeacherEarningAggregateType<T>>;
    /**
     * Group by TeacherEarning.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherEarningGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TeacherEarningGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeacherEarningGroupByArgs['orderBy'];
    } : {
        orderBy?: TeacherEarningGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeacherEarningGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeacherEarningGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TeacherEarning model
     */
    readonly fields: TeacherEarningFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TeacherEarning.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TeacherEarningClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    teacher<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    order<T extends Prisma.TeacherEarning$orderArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeacherEarning$orderArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    refund<T extends Prisma.TeacherEarning$refundArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeacherEarning$refundArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the TeacherEarning model
 */
export interface TeacherEarningFieldRefs {
    readonly id: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly teacherId: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly courseId: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly orderId: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly refundId: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly entryType: Prisma.FieldRef<"TeacherEarning", 'EarningType'>;
    readonly baseAmount: Prisma.FieldRef<"TeacherEarning", 'Decimal'>;
    readonly sharePercent: Prisma.FieldRef<"TeacherEarning", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"TeacherEarning", 'Decimal'>;
    readonly note: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly createdById: Prisma.FieldRef<"TeacherEarning", 'String'>;
    readonly saleGuard: Prisma.FieldRef<"TeacherEarning", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"TeacherEarning", 'DateTime'>;
}
/**
 * TeacherEarning findUnique
 */
export type TeacherEarningFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeacherEarning to fetch.
     */
    where: Prisma.TeacherEarningWhereUniqueInput;
};
/**
 * TeacherEarning findUniqueOrThrow
 */
export type TeacherEarningFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeacherEarning to fetch.
     */
    where: Prisma.TeacherEarningWhereUniqueInput;
};
/**
 * TeacherEarning findFirst
 */
export type TeacherEarningFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeacherEarning to fetch.
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeacherEarnings to fetch.
     */
    orderBy?: Prisma.TeacherEarningOrderByWithRelationInput | Prisma.TeacherEarningOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeacherEarnings.
     */
    cursor?: Prisma.TeacherEarningWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeacherEarnings from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeacherEarnings.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeacherEarnings.
     */
    distinct?: Prisma.TeacherEarningScalarFieldEnum | Prisma.TeacherEarningScalarFieldEnum[];
};
/**
 * TeacherEarning findFirstOrThrow
 */
export type TeacherEarningFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeacherEarning to fetch.
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeacherEarnings to fetch.
     */
    orderBy?: Prisma.TeacherEarningOrderByWithRelationInput | Prisma.TeacherEarningOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeacherEarnings.
     */
    cursor?: Prisma.TeacherEarningWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeacherEarnings from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeacherEarnings.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeacherEarnings.
     */
    distinct?: Prisma.TeacherEarningScalarFieldEnum | Prisma.TeacherEarningScalarFieldEnum[];
};
/**
 * TeacherEarning findMany
 */
export type TeacherEarningFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeacherEarnings to fetch.
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeacherEarnings to fetch.
     */
    orderBy?: Prisma.TeacherEarningOrderByWithRelationInput | Prisma.TeacherEarningOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TeacherEarnings.
     */
    cursor?: Prisma.TeacherEarningWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeacherEarnings from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeacherEarnings.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeacherEarnings.
     */
    distinct?: Prisma.TeacherEarningScalarFieldEnum | Prisma.TeacherEarningScalarFieldEnum[];
};
/**
 * TeacherEarning create
 */
export type TeacherEarningCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a TeacherEarning.
     */
    data: Prisma.XOR<Prisma.TeacherEarningCreateInput, Prisma.TeacherEarningUncheckedCreateInput>;
};
/**
 * TeacherEarning createMany
 */
export type TeacherEarningCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeacherEarnings.
     */
    data: Prisma.TeacherEarningCreateManyInput | Prisma.TeacherEarningCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TeacherEarning update
 */
export type TeacherEarningUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a TeacherEarning.
     */
    data: Prisma.XOR<Prisma.TeacherEarningUpdateInput, Prisma.TeacherEarningUncheckedUpdateInput>;
    /**
     * Choose, which TeacherEarning to update.
     */
    where: Prisma.TeacherEarningWhereUniqueInput;
};
/**
 * TeacherEarning updateMany
 */
export type TeacherEarningUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TeacherEarnings.
     */
    data: Prisma.XOR<Prisma.TeacherEarningUpdateManyMutationInput, Prisma.TeacherEarningUncheckedUpdateManyInput>;
    /**
     * Filter which TeacherEarnings to update
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * Limit how many TeacherEarnings to update.
     */
    limit?: number;
};
/**
 * TeacherEarning upsert
 */
export type TeacherEarningUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the TeacherEarning to update in case it exists.
     */
    where: Prisma.TeacherEarningWhereUniqueInput;
    /**
     * In case the TeacherEarning found by the `where` argument doesn't exist, create a new TeacherEarning with this data.
     */
    create: Prisma.XOR<Prisma.TeacherEarningCreateInput, Prisma.TeacherEarningUncheckedCreateInput>;
    /**
     * In case the TeacherEarning was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TeacherEarningUpdateInput, Prisma.TeacherEarningUncheckedUpdateInput>;
};
/**
 * TeacherEarning delete
 */
export type TeacherEarningDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which TeacherEarning to delete.
     */
    where: Prisma.TeacherEarningWhereUniqueInput;
};
/**
 * TeacherEarning deleteMany
 */
export type TeacherEarningDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeacherEarnings to delete
     */
    where?: Prisma.TeacherEarningWhereInput;
    /**
     * Limit how many TeacherEarnings to delete.
     */
    limit?: number;
};
/**
 * TeacherEarning.order
 */
export type TeacherEarning$orderArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TeacherEarning.refund
 */
export type TeacherEarning$refundArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Refund
     */
    select?: Prisma.RefundSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Refund
     */
    omit?: Prisma.RefundOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RefundInclude<ExtArgs> | null;
    where?: Prisma.RefundWhereInput;
};
/**
 * TeacherEarning without action
 */
export type TeacherEarningDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
