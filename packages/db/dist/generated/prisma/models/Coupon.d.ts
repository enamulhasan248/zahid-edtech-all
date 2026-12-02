import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model Coupon
 * CA-03 (course coupons, by the course admin) and A-06 (any coupon, by the
 * platform admin). course_id NULL = platform-wide (platform admin only).
 */
export type CouponModel = runtime.Types.Result.DefaultSelection<Prisma.$CouponPayload>;
export type AggregateCoupon = {
    _count: CouponCountAggregateOutputType | null;
    _avg: CouponAvgAggregateOutputType | null;
    _sum: CouponSumAggregateOutputType | null;
    _min: CouponMinAggregateOutputType | null;
    _max: CouponMaxAggregateOutputType | null;
};
export type CouponAvgAggregateOutputType = {
    discountValue: runtime.Decimal | null;
    maxDiscountAmount: runtime.Decimal | null;
    minOrderAmount: runtime.Decimal | null;
    maxRedemptions: number | null;
    perUserLimit: number | null;
    activeRedemptions: number | null;
};
export type CouponSumAggregateOutputType = {
    discountValue: runtime.Decimal | null;
    maxDiscountAmount: runtime.Decimal | null;
    minOrderAmount: runtime.Decimal | null;
    maxRedemptions: number | null;
    perUserLimit: number | null;
    activeRedemptions: number | null;
};
export type CouponMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    codeNormalized: string | null;
    courseId: string | null;
    discountType: $Enums.DiscountType | null;
    discountValue: runtime.Decimal | null;
    maxDiscountAmount: runtime.Decimal | null;
    minOrderAmount: runtime.Decimal | null;
    maxRedemptions: number | null;
    perUserLimit: number | null;
    activeRedemptions: number | null;
    startsAt: Date | null;
    endsAt: Date | null;
    isActive: boolean | null;
    description: string | null;
    createdById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    aliveGuard: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CouponMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    codeNormalized: string | null;
    courseId: string | null;
    discountType: $Enums.DiscountType | null;
    discountValue: runtime.Decimal | null;
    maxDiscountAmount: runtime.Decimal | null;
    minOrderAmount: runtime.Decimal | null;
    maxRedemptions: number | null;
    perUserLimit: number | null;
    activeRedemptions: number | null;
    startsAt: Date | null;
    endsAt: Date | null;
    isActive: boolean | null;
    description: string | null;
    createdById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    aliveGuard: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CouponCountAggregateOutputType = {
    id: number;
    code: number;
    codeNormalized: number;
    courseId: number;
    discountType: number;
    discountValue: number;
    maxDiscountAmount: number;
    minOrderAmount: number;
    maxRedemptions: number;
    perUserLimit: number;
    activeRedemptions: number;
    startsAt: number;
    endsAt: number;
    isActive: number;
    description: number;
    createdById: number;
    deletedAt: number;
    deletedById: number;
    aliveGuard: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CouponAvgAggregateInputType = {
    discountValue?: true;
    maxDiscountAmount?: true;
    minOrderAmount?: true;
    maxRedemptions?: true;
    perUserLimit?: true;
    activeRedemptions?: true;
};
export type CouponSumAggregateInputType = {
    discountValue?: true;
    maxDiscountAmount?: true;
    minOrderAmount?: true;
    maxRedemptions?: true;
    perUserLimit?: true;
    activeRedemptions?: true;
};
export type CouponMinAggregateInputType = {
    id?: true;
    code?: true;
    codeNormalized?: true;
    courseId?: true;
    discountType?: true;
    discountValue?: true;
    maxDiscountAmount?: true;
    minOrderAmount?: true;
    maxRedemptions?: true;
    perUserLimit?: true;
    activeRedemptions?: true;
    startsAt?: true;
    endsAt?: true;
    isActive?: true;
    description?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    aliveGuard?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CouponMaxAggregateInputType = {
    id?: true;
    code?: true;
    codeNormalized?: true;
    courseId?: true;
    discountType?: true;
    discountValue?: true;
    maxDiscountAmount?: true;
    minOrderAmount?: true;
    maxRedemptions?: true;
    perUserLimit?: true;
    activeRedemptions?: true;
    startsAt?: true;
    endsAt?: true;
    isActive?: true;
    description?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    aliveGuard?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CouponCountAggregateInputType = {
    id?: true;
    code?: true;
    codeNormalized?: true;
    courseId?: true;
    discountType?: true;
    discountValue?: true;
    maxDiscountAmount?: true;
    minOrderAmount?: true;
    maxRedemptions?: true;
    perUserLimit?: true;
    activeRedemptions?: true;
    startsAt?: true;
    endsAt?: true;
    isActive?: true;
    description?: true;
    createdById?: true;
    deletedAt?: true;
    deletedById?: true;
    aliveGuard?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CouponAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Coupon to aggregate.
     */
    where?: Prisma.CouponWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Coupons to fetch.
     */
    orderBy?: Prisma.CouponOrderByWithRelationInput | Prisma.CouponOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CouponWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Coupons.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Coupons
    **/
    _count?: true | CouponCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CouponAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CouponSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CouponMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CouponMaxAggregateInputType;
};
export type GetCouponAggregateType<T extends CouponAggregateArgs> = {
    [P in keyof T & keyof AggregateCoupon]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCoupon[P]> : Prisma.GetScalarType<T[P], AggregateCoupon[P]>;
};
export type CouponGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CouponWhereInput;
    orderBy?: Prisma.CouponOrderByWithAggregationInput | Prisma.CouponOrderByWithAggregationInput[];
    by: Prisma.CouponScalarFieldEnum[] | Prisma.CouponScalarFieldEnum;
    having?: Prisma.CouponScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CouponCountAggregateInputType | true;
    _avg?: CouponAvgAggregateInputType;
    _sum?: CouponSumAggregateInputType;
    _min?: CouponMinAggregateInputType;
    _max?: CouponMaxAggregateInputType;
};
export type CouponGroupByOutputType = {
    id: string;
    code: string;
    codeNormalized: string;
    courseId: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal;
    maxDiscountAmount: runtime.Decimal | null;
    minOrderAmount: runtime.Decimal | null;
    maxRedemptions: number | null;
    perUserLimit: number;
    activeRedemptions: number;
    startsAt: Date | null;
    endsAt: Date | null;
    isActive: boolean;
    description: string | null;
    createdById: string;
    deletedAt: Date | null;
    deletedById: string | null;
    aliveGuard: boolean | null;
    createdAt: Date;
    updatedAt: Date;
    _count: CouponCountAggregateOutputType | null;
    _avg: CouponAvgAggregateOutputType | null;
    _sum: CouponSumAggregateOutputType | null;
    _min: CouponMinAggregateOutputType | null;
    _max: CouponMaxAggregateOutputType | null;
};
export type GetCouponGroupByPayload<T extends CouponGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CouponGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CouponGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CouponGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CouponGroupByOutputType[P]>;
}>>;
export type CouponWhereInput = {
    AND?: Prisma.CouponWhereInput | Prisma.CouponWhereInput[];
    OR?: Prisma.CouponWhereInput[];
    NOT?: Prisma.CouponWhereInput | Prisma.CouponWhereInput[];
    id?: Prisma.StringFilter<"Coupon"> | string;
    code?: Prisma.StringFilter<"Coupon"> | string;
    codeNormalized?: Prisma.StringFilter<"Coupon"> | string;
    courseId?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    discountType?: Prisma.EnumDiscountTypeFilter<"Coupon"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.IntNullableFilter<"Coupon"> | number | null;
    perUserLimit?: Prisma.IntFilter<"Coupon"> | number;
    activeRedemptions?: Prisma.IntFilter<"Coupon"> | number;
    startsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    endsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"Coupon"> | boolean;
    description?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    createdById?: Prisma.StringFilter<"Coupon"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"Coupon"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseNullableScalarRelationFilter, Prisma.CourseWhereInput> | null;
    redemptions?: Prisma.CouponRedemptionListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
};
export type CouponOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    codeNormalized?: Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrderInput | Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    endsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    course?: Prisma.CourseOrderByWithRelationInput;
    redemptions?: Prisma.CouponRedemptionOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
    _relevance?: Prisma.CouponOrderByRelevanceInput;
};
export type CouponWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    codeNormalized_aliveGuard?: Prisma.CouponCodeNormalizedAliveGuardCompoundUniqueInput;
    AND?: Prisma.CouponWhereInput | Prisma.CouponWhereInput[];
    OR?: Prisma.CouponWhereInput[];
    NOT?: Prisma.CouponWhereInput | Prisma.CouponWhereInput[];
    code?: Prisma.StringFilter<"Coupon"> | string;
    codeNormalized?: Prisma.StringFilter<"Coupon"> | string;
    courseId?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    discountType?: Prisma.EnumDiscountTypeFilter<"Coupon"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.IntNullableFilter<"Coupon"> | number | null;
    perUserLimit?: Prisma.IntFilter<"Coupon"> | number;
    activeRedemptions?: Prisma.IntFilter<"Coupon"> | number;
    startsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    endsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"Coupon"> | boolean;
    description?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    createdById?: Prisma.StringFilter<"Coupon"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"Coupon"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseNullableScalarRelationFilter, Prisma.CourseWhereInput> | null;
    redemptions?: Prisma.CouponRedemptionListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
}, "id" | "codeNormalized_aliveGuard">;
export type CouponOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    codeNormalized?: Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrderInput | Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    endsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CouponCountOrderByAggregateInput;
    _avg?: Prisma.CouponAvgOrderByAggregateInput;
    _max?: Prisma.CouponMaxOrderByAggregateInput;
    _min?: Prisma.CouponMinOrderByAggregateInput;
    _sum?: Prisma.CouponSumOrderByAggregateInput;
};
export type CouponScalarWhereWithAggregatesInput = {
    AND?: Prisma.CouponScalarWhereWithAggregatesInput | Prisma.CouponScalarWhereWithAggregatesInput[];
    OR?: Prisma.CouponScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CouponScalarWhereWithAggregatesInput | Prisma.CouponScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Coupon"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Coupon"> | string;
    codeNormalized?: Prisma.StringWithAggregatesFilter<"Coupon"> | string;
    courseId?: Prisma.StringNullableWithAggregatesFilter<"Coupon"> | string | null;
    discountType?: Prisma.EnumDiscountTypeWithAggregatesFilter<"Coupon"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalWithAggregatesFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.DecimalNullableWithAggregatesFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.DecimalNullableWithAggregatesFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.IntNullableWithAggregatesFilter<"Coupon"> | number | null;
    perUserLimit?: Prisma.IntWithAggregatesFilter<"Coupon"> | number;
    activeRedemptions?: Prisma.IntWithAggregatesFilter<"Coupon"> | number;
    startsAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Coupon"> | Date | string | null;
    endsAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Coupon"> | Date | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"Coupon"> | boolean;
    description?: Prisma.StringNullableWithAggregatesFilter<"Coupon"> | string | null;
    createdById?: Prisma.StringWithAggregatesFilter<"Coupon"> | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Coupon"> | Date | string | null;
    deletedById?: Prisma.StringNullableWithAggregatesFilter<"Coupon"> | string | null;
    aliveGuard?: Prisma.BoolNullableWithAggregatesFilter<"Coupon"> | boolean | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Coupon"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Coupon"> | Date | string;
};
export type CouponCreateInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course?: Prisma.CourseCreateNestedOneWithoutCouponsInput;
    redemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutCouponInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCouponInput;
};
export type CouponUncheckedCreateInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    courseId?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutCouponInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCouponInput;
};
export type CouponUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneWithoutCouponsNestedInput;
    redemptions?: Prisma.CouponRedemptionUpdateManyWithoutCouponNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCouponNestedInput;
};
export type CouponUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutCouponNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCouponNestedInput;
};
export type CouponCreateManyInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    courseId?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CouponUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CouponUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CouponListRelationFilter = {
    every?: Prisma.CouponWhereInput;
    some?: Prisma.CouponWhereInput;
    none?: Prisma.CouponWhereInput;
};
export type CouponOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CouponOrderByRelevanceInput = {
    fields: Prisma.CouponOrderByRelevanceFieldEnum | Prisma.CouponOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type CouponCodeNormalizedAliveGuardCompoundUniqueInput = {
    codeNormalized: string;
    aliveGuard: boolean;
};
export type CouponCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    codeNormalized?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    endsAt?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CouponAvgOrderByAggregateInput = {
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
};
export type CouponMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    codeNormalized?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    endsAt?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CouponMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    codeNormalized?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    endsAt?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CouponSumOrderByAggregateInput = {
    discountValue?: Prisma.SortOrder;
    maxDiscountAmount?: Prisma.SortOrder;
    minOrderAmount?: Prisma.SortOrder;
    maxRedemptions?: Prisma.SortOrder;
    perUserLimit?: Prisma.SortOrder;
    activeRedemptions?: Prisma.SortOrder;
};
export type CouponScalarRelationFilter = {
    is?: Prisma.CouponWhereInput;
    isNot?: Prisma.CouponWhereInput;
};
export type CouponNullableScalarRelationFilter = {
    is?: Prisma.CouponWhereInput | null;
    isNot?: Prisma.CouponWhereInput | null;
};
export type CouponCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput> | Prisma.CouponCreateWithoutCourseInput[] | Prisma.CouponUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutCourseInput | Prisma.CouponCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CouponCreateManyCourseInputEnvelope;
    connect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
};
export type CouponUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput> | Prisma.CouponCreateWithoutCourseInput[] | Prisma.CouponUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutCourseInput | Prisma.CouponCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CouponCreateManyCourseInputEnvelope;
    connect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
};
export type CouponUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput> | Prisma.CouponCreateWithoutCourseInput[] | Prisma.CouponUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutCourseInput | Prisma.CouponCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CouponUpsertWithWhereUniqueWithoutCourseInput | Prisma.CouponUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CouponCreateManyCourseInputEnvelope;
    set?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    disconnect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    delete?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    connect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    update?: Prisma.CouponUpdateWithWhereUniqueWithoutCourseInput | Prisma.CouponUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CouponUpdateManyWithWhereWithoutCourseInput | Prisma.CouponUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CouponScalarWhereInput | Prisma.CouponScalarWhereInput[];
};
export type CouponUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput> | Prisma.CouponCreateWithoutCourseInput[] | Prisma.CouponUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutCourseInput | Prisma.CouponCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CouponUpsertWithWhereUniqueWithoutCourseInput | Prisma.CouponUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CouponCreateManyCourseInputEnvelope;
    set?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    disconnect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    delete?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    connect?: Prisma.CouponWhereUniqueInput | Prisma.CouponWhereUniqueInput[];
    update?: Prisma.CouponUpdateWithWhereUniqueWithoutCourseInput | Prisma.CouponUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CouponUpdateManyWithWhereWithoutCourseInput | Prisma.CouponUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CouponScalarWhereInput | Prisma.CouponScalarWhereInput[];
};
export type EnumDiscountTypeFieldUpdateOperationsInput = {
    set?: $Enums.DiscountType;
};
export type CouponCreateNestedOneWithoutRedemptionsInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutRedemptionsInput, Prisma.CouponUncheckedCreateWithoutRedemptionsInput>;
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutRedemptionsInput;
    connect?: Prisma.CouponWhereUniqueInput;
};
export type CouponUpdateOneRequiredWithoutRedemptionsNestedInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutRedemptionsInput, Prisma.CouponUncheckedCreateWithoutRedemptionsInput>;
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutRedemptionsInput;
    upsert?: Prisma.CouponUpsertWithoutRedemptionsInput;
    connect?: Prisma.CouponWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CouponUpdateToOneWithWhereWithoutRedemptionsInput, Prisma.CouponUpdateWithoutRedemptionsInput>, Prisma.CouponUncheckedUpdateWithoutRedemptionsInput>;
};
export type CouponCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutOrdersInput, Prisma.CouponUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.CouponWhereUniqueInput;
};
export type CouponUpdateOneWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.CouponCreateWithoutOrdersInput, Prisma.CouponUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CouponCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.CouponUpsertWithoutOrdersInput;
    disconnect?: Prisma.CouponWhereInput | boolean;
    delete?: Prisma.CouponWhereInput | boolean;
    connect?: Prisma.CouponWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CouponUpdateToOneWithWhereWithoutOrdersInput, Prisma.CouponUpdateWithoutOrdersInput>, Prisma.CouponUncheckedUpdateWithoutOrdersInput>;
};
export type CouponCreateWithoutCourseInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutCouponInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCouponInput;
};
export type CouponUncheckedCreateWithoutCourseInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutCouponInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCouponInput;
};
export type CouponCreateOrConnectWithoutCourseInput = {
    where: Prisma.CouponWhereUniqueInput;
    create: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput>;
};
export type CouponCreateManyCourseInputEnvelope = {
    data: Prisma.CouponCreateManyCourseInput | Prisma.CouponCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type CouponUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CouponWhereUniqueInput;
    update: Prisma.XOR<Prisma.CouponUpdateWithoutCourseInput, Prisma.CouponUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.CouponCreateWithoutCourseInput, Prisma.CouponUncheckedCreateWithoutCourseInput>;
};
export type CouponUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CouponWhereUniqueInput;
    data: Prisma.XOR<Prisma.CouponUpdateWithoutCourseInput, Prisma.CouponUncheckedUpdateWithoutCourseInput>;
};
export type CouponUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.CouponScalarWhereInput;
    data: Prisma.XOR<Prisma.CouponUpdateManyMutationInput, Prisma.CouponUncheckedUpdateManyWithoutCourseInput>;
};
export type CouponScalarWhereInput = {
    AND?: Prisma.CouponScalarWhereInput | Prisma.CouponScalarWhereInput[];
    OR?: Prisma.CouponScalarWhereInput[];
    NOT?: Prisma.CouponScalarWhereInput | Prisma.CouponScalarWhereInput[];
    id?: Prisma.StringFilter<"Coupon"> | string;
    code?: Prisma.StringFilter<"Coupon"> | string;
    codeNormalized?: Prisma.StringFilter<"Coupon"> | string;
    courseId?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    discountType?: Prisma.EnumDiscountTypeFilter<"Coupon"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.DecimalNullableFilter<"Coupon"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.IntNullableFilter<"Coupon"> | number | null;
    perUserLimit?: Prisma.IntFilter<"Coupon"> | number;
    activeRedemptions?: Prisma.IntFilter<"Coupon"> | number;
    startsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    endsAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    isActive?: Prisma.BoolFilter<"Coupon"> | boolean;
    description?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    createdById?: Prisma.StringFilter<"Coupon"> | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Coupon"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"Coupon"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"Coupon"> | boolean | null;
    createdAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Coupon"> | Date | string;
};
export type CouponCreateWithoutRedemptionsInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course?: Prisma.CourseCreateNestedOneWithoutCouponsInput;
    orders?: Prisma.OrderCreateNestedManyWithoutCouponInput;
};
export type CouponUncheckedCreateWithoutRedemptionsInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    courseId?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutCouponInput;
};
export type CouponCreateOrConnectWithoutRedemptionsInput = {
    where: Prisma.CouponWhereUniqueInput;
    create: Prisma.XOR<Prisma.CouponCreateWithoutRedemptionsInput, Prisma.CouponUncheckedCreateWithoutRedemptionsInput>;
};
export type CouponUpsertWithoutRedemptionsInput = {
    update: Prisma.XOR<Prisma.CouponUpdateWithoutRedemptionsInput, Prisma.CouponUncheckedUpdateWithoutRedemptionsInput>;
    create: Prisma.XOR<Prisma.CouponCreateWithoutRedemptionsInput, Prisma.CouponUncheckedCreateWithoutRedemptionsInput>;
    where?: Prisma.CouponWhereInput;
};
export type CouponUpdateToOneWithWhereWithoutRedemptionsInput = {
    where?: Prisma.CouponWhereInput;
    data: Prisma.XOR<Prisma.CouponUpdateWithoutRedemptionsInput, Prisma.CouponUncheckedUpdateWithoutRedemptionsInput>;
};
export type CouponUpdateWithoutRedemptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneWithoutCouponsNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCouponNestedInput;
};
export type CouponUncheckedUpdateWithoutRedemptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCouponNestedInput;
};
export type CouponCreateWithoutOrdersInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course?: Prisma.CourseCreateNestedOneWithoutCouponsInput;
    redemptions?: Prisma.CouponRedemptionCreateNestedManyWithoutCouponInput;
};
export type CouponUncheckedCreateWithoutOrdersInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    courseId?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedCreateNestedManyWithoutCouponInput;
};
export type CouponCreateOrConnectWithoutOrdersInput = {
    where: Prisma.CouponWhereUniqueInput;
    create: Prisma.XOR<Prisma.CouponCreateWithoutOrdersInput, Prisma.CouponUncheckedCreateWithoutOrdersInput>;
};
export type CouponUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.CouponUpdateWithoutOrdersInput, Prisma.CouponUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.CouponCreateWithoutOrdersInput, Prisma.CouponUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.CouponWhereInput;
};
export type CouponUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.CouponWhereInput;
    data: Prisma.XOR<Prisma.CouponUpdateWithoutOrdersInput, Prisma.CouponUncheckedUpdateWithoutOrdersInput>;
};
export type CouponUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneWithoutCouponsNestedInput;
    redemptions?: Prisma.CouponRedemptionUpdateManyWithoutCouponNestedInput;
};
export type CouponUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutCouponNestedInput;
};
export type CouponCreateManyCourseInput = {
    id?: string;
    code: string;
    codeNormalized?: string;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: number | null;
    perUserLimit?: number;
    activeRedemptions?: number;
    startsAt?: Date | string | null;
    endsAt?: Date | string | null;
    isActive?: boolean;
    description?: string | null;
    createdById: string;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    aliveGuard?: boolean | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CouponUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemptions?: Prisma.CouponRedemptionUpdateManyWithoutCouponNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutCouponNestedInput;
};
export type CouponUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemptions?: Prisma.CouponRedemptionUncheckedUpdateManyWithoutCouponNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutCouponNestedInput;
};
export type CouponUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    codeNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maxDiscountAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    minOrderAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxRedemptions?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    perUserLimit?: Prisma.IntFieldUpdateOperationsInput | number;
    activeRedemptions?: Prisma.IntFieldUpdateOperationsInput | number;
    startsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    endsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type CouponCountOutputType
 */
export type CouponCountOutputType = {
    redemptions: number;
    orders: number;
};
export type CouponCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    redemptions?: boolean | CouponCountOutputTypeCountRedemptionsArgs;
    orders?: boolean | CouponCountOutputTypeCountOrdersArgs;
};
/**
 * CouponCountOutputType without action
 */
export type CouponCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CouponCountOutputType
     */
    select?: Prisma.CouponCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * CouponCountOutputType without action
 */
export type CouponCountOutputTypeCountRedemptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CouponRedemptionWhereInput;
};
/**
 * CouponCountOutputType without action
 */
export type CouponCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
export type CouponSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    codeNormalized?: boolean;
    courseId?: boolean;
    discountType?: boolean;
    discountValue?: boolean;
    maxDiscountAmount?: boolean;
    minOrderAmount?: boolean;
    maxRedemptions?: boolean;
    perUserLimit?: boolean;
    activeRedemptions?: boolean;
    startsAt?: boolean;
    endsAt?: boolean;
    isActive?: boolean;
    description?: boolean;
    createdById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    aliveGuard?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    course?: boolean | Prisma.Coupon$courseArgs<ExtArgs>;
    redemptions?: boolean | Prisma.Coupon$redemptionsArgs<ExtArgs>;
    orders?: boolean | Prisma.Coupon$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.CouponCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["coupon"]>;
export type CouponSelectScalar = {
    id?: boolean;
    code?: boolean;
    codeNormalized?: boolean;
    courseId?: boolean;
    discountType?: boolean;
    discountValue?: boolean;
    maxDiscountAmount?: boolean;
    minOrderAmount?: boolean;
    maxRedemptions?: boolean;
    perUserLimit?: boolean;
    activeRedemptions?: boolean;
    startsAt?: boolean;
    endsAt?: boolean;
    isActive?: boolean;
    description?: boolean;
    createdById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    aliveGuard?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CouponOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "codeNormalized" | "courseId" | "discountType" | "discountValue" | "maxDiscountAmount" | "minOrderAmount" | "maxRedemptions" | "perUserLimit" | "activeRedemptions" | "startsAt" | "endsAt" | "isActive" | "description" | "createdById" | "deletedAt" | "deletedById" | "aliveGuard" | "createdAt" | "updatedAt", ExtArgs["result"]["coupon"]>;
export type CouponInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    course?: boolean | Prisma.Coupon$courseArgs<ExtArgs>;
    redemptions?: boolean | Prisma.Coupon$redemptionsArgs<ExtArgs>;
    orders?: boolean | Prisma.Coupon$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.CouponCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $CouponPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Coupon";
    objects: {
        course: Prisma.$CoursePayload<ExtArgs> | null;
        redemptions: Prisma.$CouponRedemptionPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        /**
         * upper(trim(code)); CHECK-enforced.
         */
        codeNormalized: string;
        courseId: string | null;
        discountType: $Enums.DiscountType;
        discountValue: runtime.Decimal;
        /**
         * Cap for PERCENT coupons.
         */
        maxDiscountAmount: runtime.Decimal | null;
        minOrderAmount: runtime.Decimal | null;
        /**
         * NULL = unlimited.
         */
        maxRedemptions: number | null;
        perUserLimit: number;
        /**
         * RESERVED + REDEEMED redemptions; trigger-maintained under a row lock.
         */
        activeRedemptions: number;
        startsAt: Date | null;
        endsAt: Date | null;
        isActive: boolean;
        description: string | null;
        createdById: string;
        deletedAt: Date | null;
        deletedById: string | null;
        /**
         * Codes are unique among non-deleted coupons only.
         */
        aliveGuard: boolean | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["coupon"]>;
    composites: {};
};
export type CouponGetPayload<S extends boolean | null | undefined | CouponDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CouponPayload, S>;
export type CouponCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CouponFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CouponCountAggregateInputType | true;
};
export interface CouponDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Coupon'];
        meta: {
            name: 'Coupon';
        };
    };
    /**
     * Find zero or one Coupon that matches the filter.
     * @param {CouponFindUniqueArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CouponFindUniqueArgs>(args: Prisma.SelectSubset<T, CouponFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Coupon that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CouponFindUniqueOrThrowArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CouponFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CouponFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Coupon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindFirstArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CouponFindFirstArgs>(args?: Prisma.SelectSubset<T, CouponFindFirstArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Coupon that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindFirstOrThrowArgs} args - Arguments to find a Coupon
     * @example
     * // Get one Coupon
     * const coupon = await prisma.coupon.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CouponFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CouponFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Coupons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Coupons
     * const coupons = await prisma.coupon.findMany()
     *
     * // Get first 10 Coupons
     * const coupons = await prisma.coupon.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const couponWithIdOnly = await prisma.coupon.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CouponFindManyArgs>(args?: Prisma.SelectSubset<T, CouponFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Coupon.
     * @param {CouponCreateArgs} args - Arguments to create a Coupon.
     * @example
     * // Create one Coupon
     * const Coupon = await prisma.coupon.create({
     *   data: {
     *     // ... data to create a Coupon
     *   }
     * })
     *
     */
    create<T extends CouponCreateArgs>(args: Prisma.SelectSubset<T, CouponCreateArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Coupons.
     * @param {CouponCreateManyArgs} args - Arguments to create many Coupons.
     * @example
     * // Create many Coupons
     * const coupon = await prisma.coupon.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CouponCreateManyArgs>(args?: Prisma.SelectSubset<T, CouponCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Coupon.
     * @param {CouponDeleteArgs} args - Arguments to delete one Coupon.
     * @example
     * // Delete one Coupon
     * const Coupon = await prisma.coupon.delete({
     *   where: {
     *     // ... filter to delete one Coupon
     *   }
     * })
     *
     */
    delete<T extends CouponDeleteArgs>(args: Prisma.SelectSubset<T, CouponDeleteArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Coupon.
     * @param {CouponUpdateArgs} args - Arguments to update one Coupon.
     * @example
     * // Update one Coupon
     * const coupon = await prisma.coupon.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CouponUpdateArgs>(args: Prisma.SelectSubset<T, CouponUpdateArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Coupons.
     * @param {CouponDeleteManyArgs} args - Arguments to filter Coupons to delete.
     * @example
     * // Delete a few Coupons
     * const { count } = await prisma.coupon.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CouponDeleteManyArgs>(args?: Prisma.SelectSubset<T, CouponDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Coupons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Coupons
     * const coupon = await prisma.coupon.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CouponUpdateManyArgs>(args: Prisma.SelectSubset<T, CouponUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Coupon.
     * @param {CouponUpsertArgs} args - Arguments to update or create a Coupon.
     * @example
     * // Update or create a Coupon
     * const coupon = await prisma.coupon.upsert({
     *   create: {
     *     // ... data to create a Coupon
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Coupon we want to update
     *   }
     * })
     */
    upsert<T extends CouponUpsertArgs>(args: Prisma.SelectSubset<T, CouponUpsertArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Coupons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponCountArgs} args - Arguments to filter Coupons to count.
     * @example
     * // Count the number of Coupons
     * const count = await prisma.coupon.count({
     *   where: {
     *     // ... the filter for the Coupons we want to count
     *   }
     * })
    **/
    count<T extends CouponCountArgs>(args?: Prisma.Subset<T, CouponCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CouponCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Coupon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CouponAggregateArgs>(args: Prisma.Subset<T, CouponAggregateArgs>): Prisma.PrismaPromise<GetCouponAggregateType<T>>;
    /**
     * Group by Coupon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CouponGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CouponGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CouponGroupByArgs['orderBy'];
    } : {
        orderBy?: CouponGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CouponGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCouponGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Coupon model
     */
    readonly fields: CouponFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Coupon.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CouponClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    course<T extends Prisma.Coupon$courseArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Coupon$courseArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    redemptions<T extends Prisma.Coupon$redemptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Coupon$redemptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CouponRedemptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.Coupon$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Coupon$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Coupon model
 */
export interface CouponFieldRefs {
    readonly id: Prisma.FieldRef<"Coupon", 'String'>;
    readonly code: Prisma.FieldRef<"Coupon", 'String'>;
    readonly codeNormalized: Prisma.FieldRef<"Coupon", 'String'>;
    readonly courseId: Prisma.FieldRef<"Coupon", 'String'>;
    readonly discountType: Prisma.FieldRef<"Coupon", 'DiscountType'>;
    readonly discountValue: Prisma.FieldRef<"Coupon", 'Decimal'>;
    readonly maxDiscountAmount: Prisma.FieldRef<"Coupon", 'Decimal'>;
    readonly minOrderAmount: Prisma.FieldRef<"Coupon", 'Decimal'>;
    readonly maxRedemptions: Prisma.FieldRef<"Coupon", 'Int'>;
    readonly perUserLimit: Prisma.FieldRef<"Coupon", 'Int'>;
    readonly activeRedemptions: Prisma.FieldRef<"Coupon", 'Int'>;
    readonly startsAt: Prisma.FieldRef<"Coupon", 'DateTime'>;
    readonly endsAt: Prisma.FieldRef<"Coupon", 'DateTime'>;
    readonly isActive: Prisma.FieldRef<"Coupon", 'Boolean'>;
    readonly description: Prisma.FieldRef<"Coupon", 'String'>;
    readonly createdById: Prisma.FieldRef<"Coupon", 'String'>;
    readonly deletedAt: Prisma.FieldRef<"Coupon", 'DateTime'>;
    readonly deletedById: Prisma.FieldRef<"Coupon", 'String'>;
    readonly aliveGuard: Prisma.FieldRef<"Coupon", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Coupon", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Coupon", 'DateTime'>;
}
/**
 * Coupon findUnique
 */
export type CouponFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Coupon to fetch.
     */
    where: Prisma.CouponWhereUniqueInput;
};
/**
 * Coupon findUniqueOrThrow
 */
export type CouponFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Coupon to fetch.
     */
    where: Prisma.CouponWhereUniqueInput;
};
/**
 * Coupon findFirst
 */
export type CouponFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Coupon to fetch.
     */
    where?: Prisma.CouponWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Coupons to fetch.
     */
    orderBy?: Prisma.CouponOrderByWithRelationInput | Prisma.CouponOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Coupons.
     */
    cursor?: Prisma.CouponWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Coupons.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Coupons.
     */
    distinct?: Prisma.CouponScalarFieldEnum | Prisma.CouponScalarFieldEnum[];
};
/**
 * Coupon findFirstOrThrow
 */
export type CouponFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Coupon to fetch.
     */
    where?: Prisma.CouponWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Coupons to fetch.
     */
    orderBy?: Prisma.CouponOrderByWithRelationInput | Prisma.CouponOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Coupons.
     */
    cursor?: Prisma.CouponWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Coupons.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Coupons.
     */
    distinct?: Prisma.CouponScalarFieldEnum | Prisma.CouponScalarFieldEnum[];
};
/**
 * Coupon findMany
 */
export type CouponFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Coupons to fetch.
     */
    where?: Prisma.CouponWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Coupons to fetch.
     */
    orderBy?: Prisma.CouponOrderByWithRelationInput | Prisma.CouponOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Coupons.
     */
    cursor?: Prisma.CouponWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Coupons from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Coupons.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Coupons.
     */
    distinct?: Prisma.CouponScalarFieldEnum | Prisma.CouponScalarFieldEnum[];
};
/**
 * Coupon create
 */
export type CouponCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Coupon.
     */
    data: Prisma.XOR<Prisma.CouponCreateInput, Prisma.CouponUncheckedCreateInput>;
};
/**
 * Coupon createMany
 */
export type CouponCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Coupons.
     */
    data: Prisma.CouponCreateManyInput | Prisma.CouponCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Coupon update
 */
export type CouponUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Coupon.
     */
    data: Prisma.XOR<Prisma.CouponUpdateInput, Prisma.CouponUncheckedUpdateInput>;
    /**
     * Choose, which Coupon to update.
     */
    where: Prisma.CouponWhereUniqueInput;
};
/**
 * Coupon updateMany
 */
export type CouponUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Coupons.
     */
    data: Prisma.XOR<Prisma.CouponUpdateManyMutationInput, Prisma.CouponUncheckedUpdateManyInput>;
    /**
     * Filter which Coupons to update
     */
    where?: Prisma.CouponWhereInput;
    /**
     * Limit how many Coupons to update.
     */
    limit?: number;
};
/**
 * Coupon upsert
 */
export type CouponUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Coupon to update in case it exists.
     */
    where: Prisma.CouponWhereUniqueInput;
    /**
     * In case the Coupon found by the `where` argument doesn't exist, create a new Coupon with this data.
     */
    create: Prisma.XOR<Prisma.CouponCreateInput, Prisma.CouponUncheckedCreateInput>;
    /**
     * In case the Coupon was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CouponUpdateInput, Prisma.CouponUncheckedUpdateInput>;
};
/**
 * Coupon delete
 */
export type CouponDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Coupon to delete.
     */
    where: Prisma.CouponWhereUniqueInput;
};
/**
 * Coupon deleteMany
 */
export type CouponDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Coupons to delete
     */
    where?: Prisma.CouponWhereInput;
    /**
     * Limit how many Coupons to delete.
     */
    limit?: number;
};
/**
 * Coupon.course
 */
export type Coupon$courseArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Coupon.redemptions
 */
export type Coupon$redemptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Coupon.orders
 */
export type Coupon$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Coupon without action
 */
export type CouponDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
