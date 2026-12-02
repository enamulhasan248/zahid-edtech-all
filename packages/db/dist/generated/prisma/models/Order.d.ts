import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model Order
 * One course per order. Prices are snapshots; the trigger recomputes them
 * from the course and coupon, so a client can't send its own price.
 */
export type OrderModel = runtime.Types.Result.DefaultSelection<Prisma.$OrderPayload>;
export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null;
    _avg: OrderAvgAggregateOutputType | null;
    _sum: OrderSumAggregateOutputType | null;
    _min: OrderMinAggregateOutputType | null;
    _max: OrderMaxAggregateOutputType | null;
};
export type OrderAvgAggregateOutputType = {
    listPrice: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    totalAmount: runtime.Decimal | null;
    refundedAmount: runtime.Decimal | null;
    attributionTouchId: number | null;
    lockVersion: number | null;
};
export type OrderSumAggregateOutputType = {
    listPrice: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    totalAmount: runtime.Decimal | null;
    refundedAmount: runtime.Decimal | null;
    attributionTouchId: bigint | null;
    lockVersion: number | null;
};
export type OrderMinAggregateOutputType = {
    id: string | null;
    orderNo: string | null;
    userId: string | null;
    courseId: string | null;
    status: $Enums.OrderStatus | null;
    currency: string | null;
    courseTitle: string | null;
    listPrice: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    totalAmount: runtime.Decimal | null;
    refundedAmount: runtime.Decimal | null;
    couponId: string | null;
    couponCode: string | null;
    attributionTouchId: bigint | null;
    expiresAt: Date | null;
    paidAt: Date | null;
    cancelledAt: Date | null;
    expiredAt: Date | null;
    ip: string | null;
    userAgent: string | null;
    pendingGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type OrderMaxAggregateOutputType = {
    id: string | null;
    orderNo: string | null;
    userId: string | null;
    courseId: string | null;
    status: $Enums.OrderStatus | null;
    currency: string | null;
    courseTitle: string | null;
    listPrice: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    totalAmount: runtime.Decimal | null;
    refundedAmount: runtime.Decimal | null;
    couponId: string | null;
    couponCode: string | null;
    attributionTouchId: bigint | null;
    expiresAt: Date | null;
    paidAt: Date | null;
    cancelledAt: Date | null;
    expiredAt: Date | null;
    ip: string | null;
    userAgent: string | null;
    pendingGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type OrderCountAggregateOutputType = {
    id: number;
    orderNo: number;
    userId: number;
    courseId: number;
    status: number;
    currency: number;
    courseTitle: number;
    listPrice: number;
    discountAmount: number;
    totalAmount: number;
    refundedAmount: number;
    couponId: number;
    couponCode: number;
    attributionTouchId: number;
    expiresAt: number;
    paidAt: number;
    cancelledAt: number;
    expiredAt: number;
    ip: number;
    userAgent: number;
    pendingGuard: number;
    lockVersion: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type OrderAvgAggregateInputType = {
    listPrice?: true;
    discountAmount?: true;
    totalAmount?: true;
    refundedAmount?: true;
    attributionTouchId?: true;
    lockVersion?: true;
};
export type OrderSumAggregateInputType = {
    listPrice?: true;
    discountAmount?: true;
    totalAmount?: true;
    refundedAmount?: true;
    attributionTouchId?: true;
    lockVersion?: true;
};
export type OrderMinAggregateInputType = {
    id?: true;
    orderNo?: true;
    userId?: true;
    courseId?: true;
    status?: true;
    currency?: true;
    courseTitle?: true;
    listPrice?: true;
    discountAmount?: true;
    totalAmount?: true;
    refundedAmount?: true;
    couponId?: true;
    couponCode?: true;
    attributionTouchId?: true;
    expiresAt?: true;
    paidAt?: true;
    cancelledAt?: true;
    expiredAt?: true;
    ip?: true;
    userAgent?: true;
    pendingGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type OrderMaxAggregateInputType = {
    id?: true;
    orderNo?: true;
    userId?: true;
    courseId?: true;
    status?: true;
    currency?: true;
    courseTitle?: true;
    listPrice?: true;
    discountAmount?: true;
    totalAmount?: true;
    refundedAmount?: true;
    couponId?: true;
    couponCode?: true;
    attributionTouchId?: true;
    expiresAt?: true;
    paidAt?: true;
    cancelledAt?: true;
    expiredAt?: true;
    ip?: true;
    userAgent?: true;
    pendingGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type OrderCountAggregateInputType = {
    id?: true;
    orderNo?: true;
    userId?: true;
    courseId?: true;
    status?: true;
    currency?: true;
    courseTitle?: true;
    listPrice?: true;
    discountAmount?: true;
    totalAmount?: true;
    refundedAmount?: true;
    couponId?: true;
    couponCode?: true;
    attributionTouchId?: true;
    expiresAt?: true;
    paidAt?: true;
    cancelledAt?: true;
    expiredAt?: true;
    ip?: true;
    userAgent?: true;
    pendingGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type OrderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: Prisma.OrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Orders to fetch.
     */
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.OrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Orders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType;
};
export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
    [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOrder[P]> : Prisma.GetScalarType<T[P], AggregateOrder[P]>;
};
export type OrderGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithAggregationInput | Prisma.OrderOrderByWithAggregationInput[];
    by: Prisma.OrderScalarFieldEnum[] | Prisma.OrderScalarFieldEnum;
    having?: Prisma.OrderScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OrderCountAggregateInputType | true;
    _avg?: OrderAvgAggregateInputType;
    _sum?: OrderSumAggregateInputType;
    _min?: OrderMinAggregateInputType;
    _max?: OrderMaxAggregateInputType;
};
export type OrderGroupByOutputType = {
    id: string;
    orderNo: string;
    userId: string;
    courseId: string;
    status: $Enums.OrderStatus;
    currency: string;
    courseTitle: string;
    listPrice: runtime.Decimal;
    discountAmount: runtime.Decimal;
    totalAmount: runtime.Decimal;
    refundedAmount: runtime.Decimal;
    couponId: string | null;
    couponCode: string | null;
    attributionTouchId: bigint | null;
    expiresAt: Date;
    paidAt: Date | null;
    cancelledAt: Date | null;
    expiredAt: Date | null;
    ip: string | null;
    userAgent: string | null;
    pendingGuard: boolean | null;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
    _count: OrderCountAggregateOutputType | null;
    _avg: OrderAvgAggregateOutputType | null;
    _sum: OrderSumAggregateOutputType | null;
    _min: OrderMinAggregateOutputType | null;
    _max: OrderMaxAggregateOutputType | null;
};
export type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OrderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OrderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OrderGroupByOutputType[P]>;
}>>;
export type OrderWhereInput = {
    AND?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    OR?: Prisma.OrderWhereInput[];
    NOT?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    id?: Prisma.StringFilter<"Order"> | string;
    orderNo?: Prisma.StringFilter<"Order"> | string;
    userId?: Prisma.StringFilter<"Order"> | string;
    courseId?: Prisma.StringFilter<"Order"> | string;
    status?: Prisma.EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus;
    currency?: Prisma.StringFilter<"Order"> | string;
    courseTitle?: Prisma.StringFilter<"Order"> | string;
    listPrice?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.StringNullableFilter<"Order"> | string | null;
    couponCode?: Prisma.StringNullableFilter<"Order"> | string | null;
    attributionTouchId?: Prisma.BigIntNullableFilter<"Order"> | bigint | number | null;
    expiresAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    cancelledAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    expiredAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    ip?: Prisma.StringNullableFilter<"Order"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Order"> | string | null;
    pendingGuard?: Prisma.BoolNullableFilter<"Order"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"Order"> | number;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    coupon?: Prisma.XOR<Prisma.CouponNullableScalarRelationFilter, Prisma.CouponWhereInput> | null;
    attributionTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    redemption?: Prisma.XOR<Prisma.CouponRedemptionNullableScalarRelationFilter, Prisma.CouponRedemptionWhereInput> | null;
    payments?: Prisma.PaymentListRelationFilter;
    refunds?: Prisma.RefundListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
};
export type OrderOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderNo?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    courseTitle?: Prisma.SortOrder;
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    couponId?: Prisma.SortOrderInput | Prisma.SortOrder;
    couponCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    cancelledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiredAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    course?: Prisma.CourseOrderByWithRelationInput;
    coupon?: Prisma.CouponOrderByWithRelationInput;
    attributionTouch?: Prisma.AttributionTouchOrderByWithRelationInput;
    redemption?: Prisma.CouponRedemptionOrderByWithRelationInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    refunds?: Prisma.RefundOrderByRelationAggregateInput;
    enrollments?: Prisma.EnrollmentOrderByRelationAggregateInput;
    earnings?: Prisma.TeacherEarningOrderByRelationAggregateInput;
    _relevance?: Prisma.OrderOrderByRelevanceInput;
};
export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    orderNo?: string;
    userId_courseId_pendingGuard?: Prisma.OrderUserIdCourseIdPendingGuardCompoundUniqueInput;
    AND?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    OR?: Prisma.OrderWhereInput[];
    NOT?: Prisma.OrderWhereInput | Prisma.OrderWhereInput[];
    userId?: Prisma.StringFilter<"Order"> | string;
    courseId?: Prisma.StringFilter<"Order"> | string;
    status?: Prisma.EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus;
    currency?: Prisma.StringFilter<"Order"> | string;
    courseTitle?: Prisma.StringFilter<"Order"> | string;
    listPrice?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.StringNullableFilter<"Order"> | string | null;
    couponCode?: Prisma.StringNullableFilter<"Order"> | string | null;
    attributionTouchId?: Prisma.BigIntNullableFilter<"Order"> | bigint | number | null;
    expiresAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    cancelledAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    expiredAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    ip?: Prisma.StringNullableFilter<"Order"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Order"> | string | null;
    pendingGuard?: Prisma.BoolNullableFilter<"Order"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"Order"> | number;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    coupon?: Prisma.XOR<Prisma.CouponNullableScalarRelationFilter, Prisma.CouponWhereInput> | null;
    attributionTouch?: Prisma.XOR<Prisma.AttributionTouchNullableScalarRelationFilter, Prisma.AttributionTouchWhereInput> | null;
    redemption?: Prisma.XOR<Prisma.CouponRedemptionNullableScalarRelationFilter, Prisma.CouponRedemptionWhereInput> | null;
    payments?: Prisma.PaymentListRelationFilter;
    refunds?: Prisma.RefundListRelationFilter;
    enrollments?: Prisma.EnrollmentListRelationFilter;
    earnings?: Prisma.TeacherEarningListRelationFilter;
}, "id" | "orderNo" | "userId_courseId_pendingGuard">;
export type OrderOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderNo?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    courseTitle?: Prisma.SortOrder;
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    couponId?: Prisma.SortOrderInput | Prisma.SortOrder;
    couponCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    cancelledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiredAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    pendingGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.OrderCountOrderByAggregateInput;
    _avg?: Prisma.OrderAvgOrderByAggregateInput;
    _max?: Prisma.OrderMaxOrderByAggregateInput;
    _min?: Prisma.OrderMinOrderByAggregateInput;
    _sum?: Prisma.OrderSumOrderByAggregateInput;
};
export type OrderScalarWhereWithAggregatesInput = {
    AND?: Prisma.OrderScalarWhereWithAggregatesInput | Prisma.OrderScalarWhereWithAggregatesInput[];
    OR?: Prisma.OrderScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OrderScalarWhereWithAggregatesInput | Prisma.OrderScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    orderNo?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    status?: Prisma.EnumOrderStatusWithAggregatesFilter<"Order"> | $Enums.OrderStatus;
    currency?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    courseTitle?: Prisma.StringWithAggregatesFilter<"Order"> | string;
    listPrice?: Prisma.DecimalWithAggregatesFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalWithAggregatesFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalWithAggregatesFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalWithAggregatesFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.StringNullableWithAggregatesFilter<"Order"> | string | null;
    couponCode?: Prisma.StringNullableWithAggregatesFilter<"Order"> | string | null;
    attributionTouchId?: Prisma.BigIntNullableWithAggregatesFilter<"Order"> | bigint | number | null;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"Order"> | Date | string;
    paidAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null;
    cancelledAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null;
    expiredAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null;
    ip?: Prisma.StringNullableWithAggregatesFilter<"Order"> | string | null;
    userAgent?: Prisma.StringNullableWithAggregatesFilter<"Order"> | string | null;
    pendingGuard?: Prisma.BoolNullableWithAggregatesFilter<"Order"> | boolean | null;
    lockVersion?: Prisma.IntWithAggregatesFilter<"Order"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Order"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Order"> | Date | string;
};
export type OrderCreateInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateManyInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type OrderUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderListRelationFilter = {
    every?: Prisma.OrderWhereInput;
    some?: Prisma.OrderWhereInput;
    none?: Prisma.OrderWhereInput;
};
export type OrderOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type OrderNullableScalarRelationFilter = {
    is?: Prisma.OrderWhereInput | null;
    isNot?: Prisma.OrderWhereInput | null;
};
export type OrderScalarRelationFilter = {
    is?: Prisma.OrderWhereInput;
    isNot?: Prisma.OrderWhereInput;
};
export type OrderOrderByRelevanceInput = {
    fields: Prisma.OrderOrderByRelevanceFieldEnum | Prisma.OrderOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type OrderUserIdCourseIdPendingGuardCompoundUniqueInput = {
    userId: string;
    courseId: string;
    pendingGuard: boolean;
};
export type OrderCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderNo?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    courseTitle?: Prisma.SortOrder;
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    couponId?: Prisma.SortOrder;
    couponCode?: Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    cancelledAt?: Prisma.SortOrder;
    expiredAt?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    pendingGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type OrderAvgOrderByAggregateInput = {
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type OrderMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderNo?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    courseTitle?: Prisma.SortOrder;
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    couponId?: Prisma.SortOrder;
    couponCode?: Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    cancelledAt?: Prisma.SortOrder;
    expiredAt?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    pendingGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type OrderMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderNo?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    courseTitle?: Prisma.SortOrder;
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    couponId?: Prisma.SortOrder;
    couponCode?: Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    cancelledAt?: Prisma.SortOrder;
    expiredAt?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    pendingGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type OrderSumOrderByAggregateInput = {
    listPrice?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    totalAmount?: Prisma.SortOrder;
    refundedAmount?: Prisma.SortOrder;
    attributionTouchId?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type OrderCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput> | Prisma.OrderCreateWithoutUserInput[] | Prisma.OrderUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutUserInput | Prisma.OrderCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.OrderCreateManyUserInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput> | Prisma.OrderCreateWithoutUserInput[] | Prisma.OrderUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutUserInput | Prisma.OrderCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.OrderCreateManyUserInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput> | Prisma.OrderCreateWithoutUserInput[] | Prisma.OrderUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutUserInput | Prisma.OrderCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutUserInput | Prisma.OrderUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.OrderCreateManyUserInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutUserInput | Prisma.OrderUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutUserInput | Prisma.OrderUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput> | Prisma.OrderCreateWithoutUserInput[] | Prisma.OrderUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutUserInput | Prisma.OrderCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutUserInput | Prisma.OrderUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.OrderCreateManyUserInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutUserInput | Prisma.OrderUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutUserInput | Prisma.OrderUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderCreateNestedManyWithoutAttributionTouchInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput> | Prisma.OrderCreateWithoutAttributionTouchInput[] | Prisma.OrderUncheckedCreateWithoutAttributionTouchInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutAttributionTouchInput | Prisma.OrderCreateOrConnectWithoutAttributionTouchInput[];
    createMany?: Prisma.OrderCreateManyAttributionTouchInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUncheckedCreateNestedManyWithoutAttributionTouchInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput> | Prisma.OrderCreateWithoutAttributionTouchInput[] | Prisma.OrderUncheckedCreateWithoutAttributionTouchInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutAttributionTouchInput | Prisma.OrderCreateOrConnectWithoutAttributionTouchInput[];
    createMany?: Prisma.OrderCreateManyAttributionTouchInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUpdateManyWithoutAttributionTouchNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput> | Prisma.OrderCreateWithoutAttributionTouchInput[] | Prisma.OrderUncheckedCreateWithoutAttributionTouchInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutAttributionTouchInput | Prisma.OrderCreateOrConnectWithoutAttributionTouchInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutAttributionTouchInput | Prisma.OrderUpsertWithWhereUniqueWithoutAttributionTouchInput[];
    createMany?: Prisma.OrderCreateManyAttributionTouchInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutAttributionTouchInput | Prisma.OrderUpdateWithWhereUniqueWithoutAttributionTouchInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutAttributionTouchInput | Prisma.OrderUpdateManyWithWhereWithoutAttributionTouchInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderUncheckedUpdateManyWithoutAttributionTouchNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput> | Prisma.OrderCreateWithoutAttributionTouchInput[] | Prisma.OrderUncheckedCreateWithoutAttributionTouchInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutAttributionTouchInput | Prisma.OrderCreateOrConnectWithoutAttributionTouchInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutAttributionTouchInput | Prisma.OrderUpsertWithWhereUniqueWithoutAttributionTouchInput[];
    createMany?: Prisma.OrderCreateManyAttributionTouchInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutAttributionTouchInput | Prisma.OrderUpdateWithWhereUniqueWithoutAttributionTouchInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutAttributionTouchInput | Prisma.OrderUpdateManyWithWhereWithoutAttributionTouchInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput> | Prisma.OrderCreateWithoutCourseInput[] | Prisma.OrderUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCourseInput | Prisma.OrderCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.OrderCreateManyCourseInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput> | Prisma.OrderCreateWithoutCourseInput[] | Prisma.OrderUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCourseInput | Prisma.OrderCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.OrderCreateManyCourseInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput> | Prisma.OrderCreateWithoutCourseInput[] | Prisma.OrderUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCourseInput | Prisma.OrderCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutCourseInput | Prisma.OrderUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.OrderCreateManyCourseInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutCourseInput | Prisma.OrderUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutCourseInput | Prisma.OrderUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput> | Prisma.OrderCreateWithoutCourseInput[] | Prisma.OrderUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCourseInput | Prisma.OrderCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutCourseInput | Prisma.OrderUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.OrderCreateManyCourseInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutCourseInput | Prisma.OrderUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutCourseInput | Prisma.OrderUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutEnrollmentsInput, Prisma.OrderUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutEnrollmentsInput, Prisma.OrderUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.OrderUpsertWithoutEnrollmentsInput;
    disconnect?: Prisma.OrderWhereInput | boolean;
    delete?: Prisma.OrderWhereInput | boolean;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.OrderUpdateWithoutEnrollmentsInput>, Prisma.OrderUncheckedUpdateWithoutEnrollmentsInput>;
};
export type OrderCreateNestedManyWithoutCouponInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput> | Prisma.OrderCreateWithoutCouponInput[] | Prisma.OrderUncheckedCreateWithoutCouponInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCouponInput | Prisma.OrderCreateOrConnectWithoutCouponInput[];
    createMany?: Prisma.OrderCreateManyCouponInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUncheckedCreateNestedManyWithoutCouponInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput> | Prisma.OrderCreateWithoutCouponInput[] | Prisma.OrderUncheckedCreateWithoutCouponInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCouponInput | Prisma.OrderCreateOrConnectWithoutCouponInput[];
    createMany?: Prisma.OrderCreateManyCouponInputEnvelope;
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
};
export type OrderUpdateManyWithoutCouponNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput> | Prisma.OrderCreateWithoutCouponInput[] | Prisma.OrderUncheckedCreateWithoutCouponInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCouponInput | Prisma.OrderCreateOrConnectWithoutCouponInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutCouponInput | Prisma.OrderUpsertWithWhereUniqueWithoutCouponInput[];
    createMany?: Prisma.OrderCreateManyCouponInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutCouponInput | Prisma.OrderUpdateWithWhereUniqueWithoutCouponInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutCouponInput | Prisma.OrderUpdateManyWithWhereWithoutCouponInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderUncheckedUpdateManyWithoutCouponNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput> | Prisma.OrderCreateWithoutCouponInput[] | Prisma.OrderUncheckedCreateWithoutCouponInput[];
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutCouponInput | Prisma.OrderCreateOrConnectWithoutCouponInput[];
    upsert?: Prisma.OrderUpsertWithWhereUniqueWithoutCouponInput | Prisma.OrderUpsertWithWhereUniqueWithoutCouponInput[];
    createMany?: Prisma.OrderCreateManyCouponInputEnvelope;
    set?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    disconnect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    delete?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    connect?: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereUniqueInput[];
    update?: Prisma.OrderUpdateWithWhereUniqueWithoutCouponInput | Prisma.OrderUpdateWithWhereUniqueWithoutCouponInput[];
    updateMany?: Prisma.OrderUpdateManyWithWhereWithoutCouponInput | Prisma.OrderUpdateManyWithWhereWithoutCouponInput[];
    deleteMany?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
};
export type OrderCreateNestedOneWithoutRedemptionInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutRedemptionInput, Prisma.OrderUncheckedCreateWithoutRedemptionInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutRedemptionInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneRequiredWithoutRedemptionNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutRedemptionInput, Prisma.OrderUncheckedCreateWithoutRedemptionInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutRedemptionInput;
    upsert?: Prisma.OrderUpsertWithoutRedemptionInput;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutRedemptionInput, Prisma.OrderUpdateWithoutRedemptionInput>, Prisma.OrderUncheckedUpdateWithoutRedemptionInput>;
};
export type EnumOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrderStatus;
};
export type OrderCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutPaymentsInput, Prisma.OrderUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutPaymentsInput, Prisma.OrderUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.OrderUpsertWithoutPaymentsInput;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutPaymentsInput, Prisma.OrderUpdateWithoutPaymentsInput>, Prisma.OrderUncheckedUpdateWithoutPaymentsInput>;
};
export type OrderCreateNestedOneWithoutRefundsInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutRefundsInput, Prisma.OrderUncheckedCreateWithoutRefundsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutRefundsInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneRequiredWithoutRefundsNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutRefundsInput, Prisma.OrderUncheckedCreateWithoutRefundsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutRefundsInput;
    upsert?: Prisma.OrderUpsertWithoutRefundsInput;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutRefundsInput, Prisma.OrderUpdateWithoutRefundsInput>, Prisma.OrderUncheckedUpdateWithoutRefundsInput>;
};
export type OrderCreateNestedOneWithoutEarningsInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutEarningsInput, Prisma.OrderUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutEarningsInput;
    connect?: Prisma.OrderWhereUniqueInput;
};
export type OrderUpdateOneWithoutEarningsNestedInput = {
    create?: Prisma.XOR<Prisma.OrderCreateWithoutEarningsInput, Prisma.OrderUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.OrderCreateOrConnectWithoutEarningsInput;
    upsert?: Prisma.OrderUpsertWithoutEarningsInput;
    disconnect?: Prisma.OrderWhereInput | boolean;
    delete?: Prisma.OrderWhereInput | boolean;
    connect?: Prisma.OrderWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.OrderUpdateToOneWithWhereWithoutEarningsInput, Prisma.OrderUpdateWithoutEarningsInput>, Prisma.OrderUncheckedUpdateWithoutEarningsInput>;
};
export type OrderCreateWithoutUserInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutUserInput = {
    id?: string;
    orderNo?: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutUserInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput>;
};
export type OrderCreateManyUserInputEnvelope = {
    data: Prisma.OrderCreateManyUserInput | Prisma.OrderCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type OrderUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.OrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderUpdateWithoutUserInput, Prisma.OrderUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutUserInput, Prisma.OrderUncheckedCreateWithoutUserInput>;
};
export type OrderUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.OrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutUserInput, Prisma.OrderUncheckedUpdateWithoutUserInput>;
};
export type OrderUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.OrderScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyWithoutUserInput>;
};
export type OrderScalarWhereInput = {
    AND?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
    OR?: Prisma.OrderScalarWhereInput[];
    NOT?: Prisma.OrderScalarWhereInput | Prisma.OrderScalarWhereInput[];
    id?: Prisma.StringFilter<"Order"> | string;
    orderNo?: Prisma.StringFilter<"Order"> | string;
    userId?: Prisma.StringFilter<"Order"> | string;
    courseId?: Prisma.StringFilter<"Order"> | string;
    status?: Prisma.EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus;
    currency?: Prisma.StringFilter<"Order"> | string;
    courseTitle?: Prisma.StringFilter<"Order"> | string;
    listPrice?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFilter<"Order"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.StringNullableFilter<"Order"> | string | null;
    couponCode?: Prisma.StringNullableFilter<"Order"> | string | null;
    attributionTouchId?: Prisma.BigIntNullableFilter<"Order"> | bigint | number | null;
    expiresAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    cancelledAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    expiredAt?: Prisma.DateTimeNullableFilter<"Order"> | Date | string | null;
    ip?: Prisma.StringNullableFilter<"Order"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"Order"> | string | null;
    pendingGuard?: Prisma.BoolNullableFilter<"Order"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"Order"> | number;
    createdAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Order"> | Date | string;
};
export type OrderCreateWithoutAttributionTouchInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutAttributionTouchInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutAttributionTouchInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput>;
};
export type OrderCreateManyAttributionTouchInputEnvelope = {
    data: Prisma.OrderCreateManyAttributionTouchInput | Prisma.OrderCreateManyAttributionTouchInput[];
    skipDuplicates?: boolean;
};
export type OrderUpsertWithWhereUniqueWithoutAttributionTouchInput = {
    where: Prisma.OrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderUpdateWithoutAttributionTouchInput, Prisma.OrderUncheckedUpdateWithoutAttributionTouchInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutAttributionTouchInput, Prisma.OrderUncheckedCreateWithoutAttributionTouchInput>;
};
export type OrderUpdateWithWhereUniqueWithoutAttributionTouchInput = {
    where: Prisma.OrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutAttributionTouchInput, Prisma.OrderUncheckedUpdateWithoutAttributionTouchInput>;
};
export type OrderUpdateManyWithWhereWithoutAttributionTouchInput = {
    where: Prisma.OrderScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyWithoutAttributionTouchInput>;
};
export type OrderCreateWithoutCourseInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutCourseInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutCourseInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput>;
};
export type OrderCreateManyCourseInputEnvelope = {
    data: Prisma.OrderCreateManyCourseInput | Prisma.OrderCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type OrderUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.OrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderUpdateWithoutCourseInput, Prisma.OrderUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutCourseInput, Prisma.OrderUncheckedCreateWithoutCourseInput>;
};
export type OrderUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.OrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutCourseInput, Prisma.OrderUncheckedUpdateWithoutCourseInput>;
};
export type OrderUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.OrderScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyWithoutCourseInput>;
};
export type OrderCreateWithoutEnrollmentsInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutEnrollmentsInput, Prisma.OrderUncheckedCreateWithoutEnrollmentsInput>;
};
export type OrderUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutEnrollmentsInput, Prisma.OrderUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutEnrollmentsInput, Prisma.OrderUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutEnrollmentsInput, Prisma.OrderUncheckedUpdateWithoutEnrollmentsInput>;
};
export type OrderUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateWithoutCouponInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutCouponInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutCouponInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput>;
};
export type OrderCreateManyCouponInputEnvelope = {
    data: Prisma.OrderCreateManyCouponInput | Prisma.OrderCreateManyCouponInput[];
    skipDuplicates?: boolean;
};
export type OrderUpsertWithWhereUniqueWithoutCouponInput = {
    where: Prisma.OrderWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderUpdateWithoutCouponInput, Prisma.OrderUncheckedUpdateWithoutCouponInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutCouponInput, Prisma.OrderUncheckedCreateWithoutCouponInput>;
};
export type OrderUpdateWithWhereUniqueWithoutCouponInput = {
    where: Prisma.OrderWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutCouponInput, Prisma.OrderUncheckedUpdateWithoutCouponInput>;
};
export type OrderUpdateManyWithWhereWithoutCouponInput = {
    where: Prisma.OrderScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyWithoutCouponInput>;
};
export type OrderCreateWithoutRedemptionInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutRedemptionInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutRedemptionInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutRedemptionInput, Prisma.OrderUncheckedCreateWithoutRedemptionInput>;
};
export type OrderUpsertWithoutRedemptionInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutRedemptionInput, Prisma.OrderUncheckedUpdateWithoutRedemptionInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutRedemptionInput, Prisma.OrderUncheckedCreateWithoutRedemptionInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutRedemptionInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutRedemptionInput, Prisma.OrderUncheckedUpdateWithoutRedemptionInput>;
};
export type OrderUpdateWithoutRedemptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutRedemptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateWithoutPaymentsInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutPaymentsInput, Prisma.OrderUncheckedCreateWithoutPaymentsInput>;
};
export type OrderUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutPaymentsInput, Prisma.OrderUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutPaymentsInput, Prisma.OrderUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutPaymentsInput, Prisma.OrderUncheckedUpdateWithoutPaymentsInput>;
};
export type OrderUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateWithoutRefundsInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutRefundsInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutRefundsInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutRefundsInput, Prisma.OrderUncheckedCreateWithoutRefundsInput>;
};
export type OrderUpsertWithoutRefundsInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutRefundsInput, Prisma.OrderUncheckedUpdateWithoutRefundsInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutRefundsInput, Prisma.OrderUncheckedCreateWithoutRefundsInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutRefundsInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutRefundsInput, Prisma.OrderUncheckedUpdateWithoutRefundsInput>;
};
export type OrderUpdateWithoutRefundsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutRefundsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateWithoutEarningsInput = {
    id?: string;
    orderNo?: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutOrdersInput;
    course: Prisma.CourseCreateNestedOneWithoutOrdersInput;
    coupon?: Prisma.CouponCreateNestedOneWithoutOrdersInput;
    attributionTouch?: Prisma.AttributionTouchCreateNestedOneWithoutOrdersInput;
    redemption?: Prisma.CouponRedemptionCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentCreateNestedManyWithoutOrderInput;
};
export type OrderUncheckedCreateWithoutEarningsInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedCreateNestedOneWithoutOrderInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutOrderInput;
    refunds?: Prisma.RefundUncheckedCreateNestedManyWithoutOrderInput;
    enrollments?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutOrderInput;
};
export type OrderCreateOrConnectWithoutEarningsInput = {
    where: Prisma.OrderWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderCreateWithoutEarningsInput, Prisma.OrderUncheckedCreateWithoutEarningsInput>;
};
export type OrderUpsertWithoutEarningsInput = {
    update: Prisma.XOR<Prisma.OrderUpdateWithoutEarningsInput, Prisma.OrderUncheckedUpdateWithoutEarningsInput>;
    create: Prisma.XOR<Prisma.OrderCreateWithoutEarningsInput, Prisma.OrderUncheckedCreateWithoutEarningsInput>;
    where?: Prisma.OrderWhereInput;
};
export type OrderUpdateToOneWithWhereWithoutEarningsInput = {
    where?: Prisma.OrderWhereInput;
    data: Prisma.XOR<Prisma.OrderUpdateWithoutEarningsInput, Prisma.OrderUncheckedUpdateWithoutEarningsInput>;
};
export type OrderUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderCreateManyUserInput = {
    id?: string;
    orderNo?: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type OrderUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderCreateManyAttributionTouchInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type OrderUpdateWithoutAttributionTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutAttributionTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateManyWithoutAttributionTouchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderCreateManyCourseInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: string | null;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type OrderUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    coupon?: Prisma.CouponUpdateOneWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderCreateManyCouponInput = {
    id?: string;
    orderNo?: string;
    userId: string;
    courseId: string;
    status?: $Enums.OrderStatus;
    currency?: string;
    courseTitle?: string;
    listPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: string | null;
    attributionTouchId?: bigint | number | null;
    expiresAt?: Date | string;
    paidAt?: Date | string | null;
    cancelledAt?: Date | string | null;
    expiredAt?: Date | string | null;
    ip?: string | null;
    userAgent?: string | null;
    pendingGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type OrderUpdateWithoutCouponInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutOrdersNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutOrdersNestedInput;
    attributionTouch?: Prisma.AttributionTouchUpdateOneWithoutOrdersNestedInput;
    redemption?: Prisma.CouponRedemptionUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateWithoutCouponInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    redemption?: Prisma.CouponRedemptionUncheckedUpdateOneWithoutOrderNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutOrderNestedInput;
    refunds?: Prisma.RefundUncheckedUpdateManyWithoutOrderNestedInput;
    enrollments?: Prisma.EnrollmentUncheckedUpdateManyWithoutOrderNestedInput;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutOrderNestedInput;
};
export type OrderUncheckedUpdateManyWithoutCouponInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderNo?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    courseTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    listPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    totalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refundedAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    couponCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attributionTouchId?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cancelledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiredAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pendingGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type OrderCountOutputType
 */
export type OrderCountOutputType = {
    payments: number;
    refunds: number;
    enrollments: number;
    earnings: number;
};
export type OrderCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payments?: boolean | OrderCountOutputTypeCountPaymentsArgs;
    refunds?: boolean | OrderCountOutputTypeCountRefundsArgs;
    enrollments?: boolean | OrderCountOutputTypeCountEnrollmentsArgs;
    earnings?: boolean | OrderCountOutputTypeCountEarningsArgs;
};
/**
 * OrderCountOutputType without action
 */
export type OrderCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderCountOutputType
     */
    select?: Prisma.OrderCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * OrderCountOutputType without action
 */
export type OrderCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
/**
 * OrderCountOutputType without action
 */
export type OrderCountOutputTypeCountRefundsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RefundWhereInput;
};
/**
 * OrderCountOutputType without action
 */
export type OrderCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EnrollmentWhereInput;
};
/**
 * OrderCountOutputType without action
 */
export type OrderCountOutputTypeCountEarningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherEarningWhereInput;
};
export type OrderSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderNo?: boolean;
    userId?: boolean;
    courseId?: boolean;
    status?: boolean;
    currency?: boolean;
    courseTitle?: boolean;
    listPrice?: boolean;
    discountAmount?: boolean;
    totalAmount?: boolean;
    refundedAmount?: boolean;
    couponId?: boolean;
    couponCode?: boolean;
    attributionTouchId?: boolean;
    expiresAt?: boolean;
    paidAt?: boolean;
    cancelledAt?: boolean;
    expiredAt?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    pendingGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    coupon?: boolean | Prisma.Order$couponArgs<ExtArgs>;
    attributionTouch?: boolean | Prisma.Order$attributionTouchArgs<ExtArgs>;
    redemption?: boolean | Prisma.Order$redemptionArgs<ExtArgs>;
    payments?: boolean | Prisma.Order$paymentsArgs<ExtArgs>;
    refunds?: boolean | Prisma.Order$refundsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Order$enrollmentsArgs<ExtArgs>;
    earnings?: boolean | Prisma.Order$earningsArgs<ExtArgs>;
    _count?: boolean | Prisma.OrderCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["order"]>;
export type OrderSelectScalar = {
    id?: boolean;
    orderNo?: boolean;
    userId?: boolean;
    courseId?: boolean;
    status?: boolean;
    currency?: boolean;
    courseTitle?: boolean;
    listPrice?: boolean;
    discountAmount?: boolean;
    totalAmount?: boolean;
    refundedAmount?: boolean;
    couponId?: boolean;
    couponCode?: boolean;
    attributionTouchId?: boolean;
    expiresAt?: boolean;
    paidAt?: boolean;
    cancelledAt?: boolean;
    expiredAt?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    pendingGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type OrderOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderNo" | "userId" | "courseId" | "status" | "currency" | "courseTitle" | "listPrice" | "discountAmount" | "totalAmount" | "refundedAmount" | "couponId" | "couponCode" | "attributionTouchId" | "expiresAt" | "paidAt" | "cancelledAt" | "expiredAt" | "ip" | "userAgent" | "pendingGuard" | "lockVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["order"]>;
export type OrderInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    coupon?: boolean | Prisma.Order$couponArgs<ExtArgs>;
    attributionTouch?: boolean | Prisma.Order$attributionTouchArgs<ExtArgs>;
    redemption?: boolean | Prisma.Order$redemptionArgs<ExtArgs>;
    payments?: boolean | Prisma.Order$paymentsArgs<ExtArgs>;
    refunds?: boolean | Prisma.Order$refundsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Order$enrollmentsArgs<ExtArgs>;
    earnings?: boolean | Prisma.Order$earningsArgs<ExtArgs>;
    _count?: boolean | Prisma.OrderCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $OrderPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Order";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        course: Prisma.$CoursePayload<ExtArgs>;
        coupon: Prisma.$CouponPayload<ExtArgs> | null;
        attributionTouch: Prisma.$AttributionTouchPayload<ExtArgs> | null;
        redemption: Prisma.$CouponRedemptionPayload<ExtArgs> | null;
        payments: Prisma.$PaymentPayload<ExtArgs>[];
        refunds: Prisma.$RefundPayload<ExtArgs>[];
        enrollments: Prisma.$EnrollmentPayload<ExtArgs>[];
        earnings: Prisma.$TeacherEarningPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        /**
         * ORD-<Dhaka year>-<6 digits>, set by trigger.
         */
        orderNo: string;
        userId: string;
        courseId: string;
        status: $Enums.OrderStatus;
        currency: string;
        courseTitle: string;
        listPrice: runtime.Decimal;
        discountAmount: runtime.Decimal;
        totalAmount: runtime.Decimal;
        /**
         * Sum of COMPLETED refunds on the captured payment (trigger-checked).
         */
        refundedAmount: runtime.Decimal;
        couponId: string | null;
        couponCode: string | null;
        /**
         * Last-touch attribution at checkout (analytics #4: revenue by source).
         */
        attributionTouchId: bigint | null;
        /**
         * Set by trigger from platform_settings.order_ttl_minutes.
         */
        expiresAt: Date;
        paidAt: Date | null;
        cancelledAt: Date | null;
        expiredAt: Date | null;
        ip: string | null;
        userAgent: string | null;
        /**
         * 1 while PENDING → a double-click on "Buy" can't create two open orders.
         */
        pendingGuard: boolean | null;
        lockVersion: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["order"]>;
    composites: {};
};
export type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OrderPayload, S>;
export type OrderCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OrderCountAggregateInputType | true;
};
export interface OrderDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Order'];
        meta: {
            name: 'Order';
        };
    };
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: Prisma.SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: Prisma.SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     *
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     *
     */
    findMany<T extends OrderFindManyArgs>(args?: Prisma.SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     *
     */
    create<T extends OrderCreateArgs>(args: Prisma.SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends OrderCreateManyArgs>(args?: Prisma.SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     *
     */
    delete<T extends OrderDeleteArgs>(args: Prisma.SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends OrderUpdateArgs>(args: Prisma.SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: Prisma.SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends OrderUpdateManyArgs>(args: Prisma.SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: Prisma.SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(args?: Prisma.Subset<T, OrderCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OrderCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderAggregateArgs>(args: Prisma.Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>;
    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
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
    groupBy<T extends OrderGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OrderGroupByArgs['orderBy'];
    } : {
        orderBy?: OrderGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Order model
     */
    readonly fields: OrderFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Order.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__OrderClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    coupon<T extends Prisma.Order$couponArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$couponArgs<ExtArgs>>): Prisma.Prisma__CouponClient<runtime.Types.Result.GetResult<Prisma.$CouponPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    attributionTouch<T extends Prisma.Order$attributionTouchArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$attributionTouchArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    redemption<T extends Prisma.Order$redemptionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$redemptionArgs<ExtArgs>>): Prisma.Prisma__CouponRedemptionClient<runtime.Types.Result.GetResult<Prisma.$CouponRedemptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    payments<T extends Prisma.Order$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    refunds<T extends Prisma.Order$refundsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$refundsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    enrollments<T extends Prisma.Order$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    earnings<T extends Prisma.Order$earningsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Order$earningsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Order model
 */
export interface OrderFieldRefs {
    readonly id: Prisma.FieldRef<"Order", 'String'>;
    readonly orderNo: Prisma.FieldRef<"Order", 'String'>;
    readonly userId: Prisma.FieldRef<"Order", 'String'>;
    readonly courseId: Prisma.FieldRef<"Order", 'String'>;
    readonly status: Prisma.FieldRef<"Order", 'OrderStatus'>;
    readonly currency: Prisma.FieldRef<"Order", 'String'>;
    readonly courseTitle: Prisma.FieldRef<"Order", 'String'>;
    readonly listPrice: Prisma.FieldRef<"Order", 'Decimal'>;
    readonly discountAmount: Prisma.FieldRef<"Order", 'Decimal'>;
    readonly totalAmount: Prisma.FieldRef<"Order", 'Decimal'>;
    readonly refundedAmount: Prisma.FieldRef<"Order", 'Decimal'>;
    readonly couponId: Prisma.FieldRef<"Order", 'String'>;
    readonly couponCode: Prisma.FieldRef<"Order", 'String'>;
    readonly attributionTouchId: Prisma.FieldRef<"Order", 'BigInt'>;
    readonly expiresAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly paidAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly cancelledAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly expiredAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly ip: Prisma.FieldRef<"Order", 'String'>;
    readonly userAgent: Prisma.FieldRef<"Order", 'String'>;
    readonly pendingGuard: Prisma.FieldRef<"Order", 'Boolean'>;
    readonly lockVersion: Prisma.FieldRef<"Order", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Order", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Order", 'DateTime'>;
}
/**
 * Order findUnique
 */
export type OrderFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Order to fetch.
     */
    where: Prisma.OrderWhereUniqueInput;
};
/**
 * Order findUniqueOrThrow
 */
export type OrderFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Order to fetch.
     */
    where: Prisma.OrderWhereUniqueInput;
};
/**
 * Order findFirst
 */
export type OrderFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Order to fetch.
     */
    where?: Prisma.OrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Orders to fetch.
     */
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Orders.
     */
    cursor?: Prisma.OrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Orders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Orders.
     */
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
/**
 * Order findFirstOrThrow
 */
export type OrderFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Order to fetch.
     */
    where?: Prisma.OrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Orders to fetch.
     */
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Orders.
     */
    cursor?: Prisma.OrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Orders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Orders.
     */
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
/**
 * Order findMany
 */
export type OrderFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Orders to fetch.
     */
    where?: Prisma.OrderWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Orders to fetch.
     */
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Orders.
     */
    cursor?: Prisma.OrderWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Orders.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Orders.
     */
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
/**
 * Order create
 */
export type OrderCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Order.
     */
    data: Prisma.XOR<Prisma.OrderCreateInput, Prisma.OrderUncheckedCreateInput>;
};
/**
 * Order createMany
 */
export type OrderCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: Prisma.OrderCreateManyInput | Prisma.OrderCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Order update
 */
export type OrderUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Order.
     */
    data: Prisma.XOR<Prisma.OrderUpdateInput, Prisma.OrderUncheckedUpdateInput>;
    /**
     * Choose, which Order to update.
     */
    where: Prisma.OrderWhereUniqueInput;
};
/**
 * Order updateMany
 */
export type OrderUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: Prisma.XOR<Prisma.OrderUpdateManyMutationInput, Prisma.OrderUncheckedUpdateManyInput>;
    /**
     * Filter which Orders to update
     */
    where?: Prisma.OrderWhereInput;
    /**
     * Limit how many Orders to update.
     */
    limit?: number;
};
/**
 * Order upsert
 */
export type OrderUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: Prisma.OrderWhereUniqueInput;
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: Prisma.XOR<Prisma.OrderCreateInput, Prisma.OrderUncheckedCreateInput>;
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.OrderUpdateInput, Prisma.OrderUncheckedUpdateInput>;
};
/**
 * Order delete
 */
export type OrderDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Order to delete.
     */
    where: Prisma.OrderWhereUniqueInput;
};
/**
 * Order deleteMany
 */
export type OrderDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: Prisma.OrderWhereInput;
    /**
     * Limit how many Orders to delete.
     */
    limit?: number;
};
/**
 * Order.coupon
 */
export type Order$couponArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Order.attributionTouch
 */
export type Order$attributionTouchArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Order.redemption
 */
export type Order$redemptionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * Order.payments
 */
export type Order$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: Prisma.PaymentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Payment
     */
    omit?: Prisma.PaymentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PaymentInclude<ExtArgs> | null;
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    cursor?: Prisma.PaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
/**
 * Order.refunds
 */
export type Order$refundsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.RefundOrderByWithRelationInput | Prisma.RefundOrderByWithRelationInput[];
    cursor?: Prisma.RefundWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RefundScalarFieldEnum | Prisma.RefundScalarFieldEnum[];
};
/**
 * Order.enrollments
 */
export type Order$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Order.earnings
 */
export type Order$earningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Order without action
 */
export type OrderDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
