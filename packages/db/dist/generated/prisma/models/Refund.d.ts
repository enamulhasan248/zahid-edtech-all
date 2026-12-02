import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model Refund
 * A-06. Gateway refunds go through SSLCommerz' refund API; MANUAL refunds are
 * paid outside (bKash, bank) and recorded here.
 */
export type RefundModel = runtime.Types.Result.DefaultSelection<Prisma.$RefundPayload>;
export type AggregateRefund = {
    _count: RefundCountAggregateOutputType | null;
    _avg: RefundAvgAggregateOutputType | null;
    _sum: RefundSumAggregateOutputType | null;
    _min: RefundMinAggregateOutputType | null;
    _max: RefundMaxAggregateOutputType | null;
};
export type RefundAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type RefundSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type RefundMinAggregateOutputType = {
    id: string | null;
    orderId: string | null;
    paymentId: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    method: $Enums.RefundMethod | null;
    status: $Enums.RefundStatus | null;
    reason: string | null;
    revokeAccess: boolean | null;
    overrideWindow: boolean | null;
    overrideReason: string | null;
    gatewayRefundRef: string | null;
    externalReference: string | null;
    failureReason: string | null;
    requestedById: string | null;
    processedById: string | null;
    requestedAt: Date | null;
    completedAt: Date | null;
    updatedAt: Date | null;
};
export type RefundMaxAggregateOutputType = {
    id: string | null;
    orderId: string | null;
    paymentId: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    method: $Enums.RefundMethod | null;
    status: $Enums.RefundStatus | null;
    reason: string | null;
    revokeAccess: boolean | null;
    overrideWindow: boolean | null;
    overrideReason: string | null;
    gatewayRefundRef: string | null;
    externalReference: string | null;
    failureReason: string | null;
    requestedById: string | null;
    processedById: string | null;
    requestedAt: Date | null;
    completedAt: Date | null;
    updatedAt: Date | null;
};
export type RefundCountAggregateOutputType = {
    id: number;
    orderId: number;
    paymentId: number;
    amount: number;
    currency: number;
    method: number;
    status: number;
    reason: number;
    revokeAccess: number;
    overrideWindow: number;
    overrideReason: number;
    gatewayRefundRef: number;
    externalReference: number;
    failureReason: number;
    requestedById: number;
    processedById: number;
    requestedAt: number;
    completedAt: number;
    updatedAt: number;
    _all: number;
};
export type RefundAvgAggregateInputType = {
    amount?: true;
};
export type RefundSumAggregateInputType = {
    amount?: true;
};
export type RefundMinAggregateInputType = {
    id?: true;
    orderId?: true;
    paymentId?: true;
    amount?: true;
    currency?: true;
    method?: true;
    status?: true;
    reason?: true;
    revokeAccess?: true;
    overrideWindow?: true;
    overrideReason?: true;
    gatewayRefundRef?: true;
    externalReference?: true;
    failureReason?: true;
    requestedById?: true;
    processedById?: true;
    requestedAt?: true;
    completedAt?: true;
    updatedAt?: true;
};
export type RefundMaxAggregateInputType = {
    id?: true;
    orderId?: true;
    paymentId?: true;
    amount?: true;
    currency?: true;
    method?: true;
    status?: true;
    reason?: true;
    revokeAccess?: true;
    overrideWindow?: true;
    overrideReason?: true;
    gatewayRefundRef?: true;
    externalReference?: true;
    failureReason?: true;
    requestedById?: true;
    processedById?: true;
    requestedAt?: true;
    completedAt?: true;
    updatedAt?: true;
};
export type RefundCountAggregateInputType = {
    id?: true;
    orderId?: true;
    paymentId?: true;
    amount?: true;
    currency?: true;
    method?: true;
    status?: true;
    reason?: true;
    revokeAccess?: true;
    overrideWindow?: true;
    overrideReason?: true;
    gatewayRefundRef?: true;
    externalReference?: true;
    failureReason?: true;
    requestedById?: true;
    processedById?: true;
    requestedAt?: true;
    completedAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type RefundAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Refund to aggregate.
     */
    where?: Prisma.RefundWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Refunds to fetch.
     */
    orderBy?: Prisma.RefundOrderByWithRelationInput | Prisma.RefundOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RefundWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Refunds from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Refunds.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Refunds
    **/
    _count?: true | RefundCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RefundAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RefundSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RefundMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RefundMaxAggregateInputType;
};
export type GetRefundAggregateType<T extends RefundAggregateArgs> = {
    [P in keyof T & keyof AggregateRefund]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRefund[P]> : Prisma.GetScalarType<T[P], AggregateRefund[P]>;
};
export type RefundGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RefundWhereInput;
    orderBy?: Prisma.RefundOrderByWithAggregationInput | Prisma.RefundOrderByWithAggregationInput[];
    by: Prisma.RefundScalarFieldEnum[] | Prisma.RefundScalarFieldEnum;
    having?: Prisma.RefundScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RefundCountAggregateInputType | true;
    _avg?: RefundAvgAggregateInputType;
    _sum?: RefundSumAggregateInputType;
    _min?: RefundMinAggregateInputType;
    _max?: RefundMaxAggregateInputType;
};
export type RefundGroupByOutputType = {
    id: string;
    orderId: string;
    paymentId: string;
    amount: runtime.Decimal;
    currency: string;
    method: $Enums.RefundMethod;
    status: $Enums.RefundStatus;
    reason: string;
    revokeAccess: boolean;
    overrideWindow: boolean;
    overrideReason: string | null;
    gatewayRefundRef: string | null;
    externalReference: string | null;
    failureReason: string | null;
    requestedById: string;
    processedById: string | null;
    requestedAt: Date;
    completedAt: Date | null;
    updatedAt: Date;
    _count: RefundCountAggregateOutputType | null;
    _avg: RefundAvgAggregateOutputType | null;
    _sum: RefundSumAggregateOutputType | null;
    _min: RefundMinAggregateOutputType | null;
    _max: RefundMaxAggregateOutputType | null;
};
export type GetRefundGroupByPayload<T extends RefundGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RefundGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RefundGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RefundGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RefundGroupByOutputType[P]>;
}>>;
export type RefundWhereInput = {
    AND?: Prisma.RefundWhereInput | Prisma.RefundWhereInput[];
    OR?: Prisma.RefundWhereInput[];
    NOT?: Prisma.RefundWhereInput | Prisma.RefundWhereInput[];
    id?: Prisma.StringFilter<"Refund"> | string;
    orderId?: Prisma.StringFilter<"Refund"> | string;
    paymentId?: Prisma.StringFilter<"Refund"> | string;
    amount?: Prisma.DecimalFilter<"Refund"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Refund"> | string;
    method?: Prisma.EnumRefundMethodFilter<"Refund"> | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFilter<"Refund"> | $Enums.RefundStatus;
    reason?: Prisma.StringFilter<"Refund"> | string;
    revokeAccess?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideWindow?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    gatewayRefundRef?: Prisma.StringNullableFilter<"Refund"> | string | null;
    externalReference?: Prisma.StringNullableFilter<"Refund"> | string | null;
    failureReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedById?: Prisma.StringFilter<"Refund"> | string;
    processedById?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"Refund"> | Date | string | null;
    updatedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    earnings?: Prisma.TeacherEarningListRelationFilter;
};
export type RefundOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    revokeAccess?: Prisma.SortOrder;
    overrideWindow?: Prisma.SortOrder;
    overrideReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    gatewayRefundRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    externalReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestedById?: Prisma.SortOrder;
    processedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    order?: Prisma.OrderOrderByWithRelationInput;
    payment?: Prisma.PaymentOrderByWithRelationInput;
    earnings?: Prisma.TeacherEarningOrderByRelationAggregateInput;
    _relevance?: Prisma.RefundOrderByRelevanceInput;
};
export type RefundWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    gatewayRefundRef?: string;
    AND?: Prisma.RefundWhereInput | Prisma.RefundWhereInput[];
    OR?: Prisma.RefundWhereInput[];
    NOT?: Prisma.RefundWhereInput | Prisma.RefundWhereInput[];
    orderId?: Prisma.StringFilter<"Refund"> | string;
    paymentId?: Prisma.StringFilter<"Refund"> | string;
    amount?: Prisma.DecimalFilter<"Refund"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Refund"> | string;
    method?: Prisma.EnumRefundMethodFilter<"Refund"> | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFilter<"Refund"> | $Enums.RefundStatus;
    reason?: Prisma.StringFilter<"Refund"> | string;
    revokeAccess?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideWindow?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    externalReference?: Prisma.StringNullableFilter<"Refund"> | string | null;
    failureReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedById?: Prisma.StringFilter<"Refund"> | string;
    processedById?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"Refund"> | Date | string | null;
    updatedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    earnings?: Prisma.TeacherEarningListRelationFilter;
}, "id" | "gatewayRefundRef">;
export type RefundOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    revokeAccess?: Prisma.SortOrder;
    overrideWindow?: Prisma.SortOrder;
    overrideReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    gatewayRefundRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    externalReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestedById?: Prisma.SortOrder;
    processedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.RefundCountOrderByAggregateInput;
    _avg?: Prisma.RefundAvgOrderByAggregateInput;
    _max?: Prisma.RefundMaxOrderByAggregateInput;
    _min?: Prisma.RefundMinOrderByAggregateInput;
    _sum?: Prisma.RefundSumOrderByAggregateInput;
};
export type RefundScalarWhereWithAggregatesInput = {
    AND?: Prisma.RefundScalarWhereWithAggregatesInput | Prisma.RefundScalarWhereWithAggregatesInput[];
    OR?: Prisma.RefundScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RefundScalarWhereWithAggregatesInput | Prisma.RefundScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    orderId?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    paymentId?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"Refund"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    method?: Prisma.EnumRefundMethodWithAggregatesFilter<"Refund"> | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusWithAggregatesFilter<"Refund"> | $Enums.RefundStatus;
    reason?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    revokeAccess?: Prisma.BoolWithAggregatesFilter<"Refund"> | boolean;
    overrideWindow?: Prisma.BoolWithAggregatesFilter<"Refund"> | boolean;
    overrideReason?: Prisma.StringNullableWithAggregatesFilter<"Refund"> | string | null;
    gatewayRefundRef?: Prisma.StringNullableWithAggregatesFilter<"Refund"> | string | null;
    externalReference?: Prisma.StringNullableWithAggregatesFilter<"Refund"> | string | null;
    failureReason?: Prisma.StringNullableWithAggregatesFilter<"Refund"> | string | null;
    requestedById?: Prisma.StringWithAggregatesFilter<"Refund"> | string;
    processedById?: Prisma.StringNullableWithAggregatesFilter<"Refund"> | string | null;
    requestedAt?: Prisma.DateTimeWithAggregatesFilter<"Refund"> | Date | string;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Refund"> | Date | string | null;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Refund"> | Date | string;
};
export type RefundCreateInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutRefundsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutRefundsInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutRefundInput;
};
export type RefundUncheckedCreateInput = {
    id?: string;
    orderId: string;
    paymentId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutRefundInput;
};
export type RefundUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutRefundsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutRefundsNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutRefundNestedInput;
};
export type RefundUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutRefundNestedInput;
};
export type RefundCreateManyInput = {
    id?: string;
    orderId: string;
    paymentId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
};
export type RefundUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RefundUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RefundListRelationFilter = {
    every?: Prisma.RefundWhereInput;
    some?: Prisma.RefundWhereInput;
    none?: Prisma.RefundWhereInput;
};
export type RefundOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RefundOrderByRelevanceInput = {
    fields: Prisma.RefundOrderByRelevanceFieldEnum | Prisma.RefundOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type RefundCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    revokeAccess?: Prisma.SortOrder;
    overrideWindow?: Prisma.SortOrder;
    overrideReason?: Prisma.SortOrder;
    gatewayRefundRef?: Prisma.SortOrder;
    externalReference?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    requestedById?: Prisma.SortOrder;
    processedById?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RefundAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type RefundMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    revokeAccess?: Prisma.SortOrder;
    overrideWindow?: Prisma.SortOrder;
    overrideReason?: Prisma.SortOrder;
    gatewayRefundRef?: Prisma.SortOrder;
    externalReference?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    requestedById?: Prisma.SortOrder;
    processedById?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RefundMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    revokeAccess?: Prisma.SortOrder;
    overrideWindow?: Prisma.SortOrder;
    overrideReason?: Prisma.SortOrder;
    gatewayRefundRef?: Prisma.SortOrder;
    externalReference?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    requestedById?: Prisma.SortOrder;
    processedById?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type RefundSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type RefundNullableScalarRelationFilter = {
    is?: Prisma.RefundWhereInput | null;
    isNot?: Prisma.RefundWhereInput | null;
};
export type RefundCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput> | Prisma.RefundCreateWithoutOrderInput[] | Prisma.RefundUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutOrderInput | Prisma.RefundCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.RefundCreateManyOrderInputEnvelope;
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
};
export type RefundUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput> | Prisma.RefundCreateWithoutOrderInput[] | Prisma.RefundUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutOrderInput | Prisma.RefundCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.RefundCreateManyOrderInputEnvelope;
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
};
export type RefundUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput> | Prisma.RefundCreateWithoutOrderInput[] | Prisma.RefundUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutOrderInput | Prisma.RefundCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.RefundUpsertWithWhereUniqueWithoutOrderInput | Prisma.RefundUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.RefundCreateManyOrderInputEnvelope;
    set?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    disconnect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    delete?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    update?: Prisma.RefundUpdateWithWhereUniqueWithoutOrderInput | Prisma.RefundUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.RefundUpdateManyWithWhereWithoutOrderInput | Prisma.RefundUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
};
export type RefundUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput> | Prisma.RefundCreateWithoutOrderInput[] | Prisma.RefundUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutOrderInput | Prisma.RefundCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.RefundUpsertWithWhereUniqueWithoutOrderInput | Prisma.RefundUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.RefundCreateManyOrderInputEnvelope;
    set?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    disconnect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    delete?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    update?: Prisma.RefundUpdateWithWhereUniqueWithoutOrderInput | Prisma.RefundUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.RefundUpdateManyWithWhereWithoutOrderInput | Prisma.RefundUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
};
export type RefundCreateNestedManyWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput> | Prisma.RefundCreateWithoutPaymentInput[] | Prisma.RefundUncheckedCreateWithoutPaymentInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutPaymentInput | Prisma.RefundCreateOrConnectWithoutPaymentInput[];
    createMany?: Prisma.RefundCreateManyPaymentInputEnvelope;
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
};
export type RefundUncheckedCreateNestedManyWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput> | Prisma.RefundCreateWithoutPaymentInput[] | Prisma.RefundUncheckedCreateWithoutPaymentInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutPaymentInput | Prisma.RefundCreateOrConnectWithoutPaymentInput[];
    createMany?: Prisma.RefundCreateManyPaymentInputEnvelope;
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
};
export type RefundUpdateManyWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput> | Prisma.RefundCreateWithoutPaymentInput[] | Prisma.RefundUncheckedCreateWithoutPaymentInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutPaymentInput | Prisma.RefundCreateOrConnectWithoutPaymentInput[];
    upsert?: Prisma.RefundUpsertWithWhereUniqueWithoutPaymentInput | Prisma.RefundUpsertWithWhereUniqueWithoutPaymentInput[];
    createMany?: Prisma.RefundCreateManyPaymentInputEnvelope;
    set?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    disconnect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    delete?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    update?: Prisma.RefundUpdateWithWhereUniqueWithoutPaymentInput | Prisma.RefundUpdateWithWhereUniqueWithoutPaymentInput[];
    updateMany?: Prisma.RefundUpdateManyWithWhereWithoutPaymentInput | Prisma.RefundUpdateManyWithWhereWithoutPaymentInput[];
    deleteMany?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
};
export type RefundUncheckedUpdateManyWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput> | Prisma.RefundCreateWithoutPaymentInput[] | Prisma.RefundUncheckedCreateWithoutPaymentInput[];
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutPaymentInput | Prisma.RefundCreateOrConnectWithoutPaymentInput[];
    upsert?: Prisma.RefundUpsertWithWhereUniqueWithoutPaymentInput | Prisma.RefundUpsertWithWhereUniqueWithoutPaymentInput[];
    createMany?: Prisma.RefundCreateManyPaymentInputEnvelope;
    set?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    disconnect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    delete?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    connect?: Prisma.RefundWhereUniqueInput | Prisma.RefundWhereUniqueInput[];
    update?: Prisma.RefundUpdateWithWhereUniqueWithoutPaymentInput | Prisma.RefundUpdateWithWhereUniqueWithoutPaymentInput[];
    updateMany?: Prisma.RefundUpdateManyWithWhereWithoutPaymentInput | Prisma.RefundUpdateManyWithWhereWithoutPaymentInput[];
    deleteMany?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
};
export type EnumRefundMethodFieldUpdateOperationsInput = {
    set?: $Enums.RefundMethod;
};
export type EnumRefundStatusFieldUpdateOperationsInput = {
    set?: $Enums.RefundStatus;
};
export type RefundCreateNestedOneWithoutEarningsInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutEarningsInput, Prisma.RefundUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutEarningsInput;
    connect?: Prisma.RefundWhereUniqueInput;
};
export type RefundUpdateOneWithoutEarningsNestedInput = {
    create?: Prisma.XOR<Prisma.RefundCreateWithoutEarningsInput, Prisma.RefundUncheckedCreateWithoutEarningsInput>;
    connectOrCreate?: Prisma.RefundCreateOrConnectWithoutEarningsInput;
    upsert?: Prisma.RefundUpsertWithoutEarningsInput;
    disconnect?: Prisma.RefundWhereInput | boolean;
    delete?: Prisma.RefundWhereInput | boolean;
    connect?: Prisma.RefundWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RefundUpdateToOneWithWhereWithoutEarningsInput, Prisma.RefundUpdateWithoutEarningsInput>, Prisma.RefundUncheckedUpdateWithoutEarningsInput>;
};
export type RefundCreateWithoutOrderInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    payment: Prisma.PaymentCreateNestedOneWithoutRefundsInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutRefundInput;
};
export type RefundUncheckedCreateWithoutOrderInput = {
    id?: string;
    paymentId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutRefundInput;
};
export type RefundCreateOrConnectWithoutOrderInput = {
    where: Prisma.RefundWhereUniqueInput;
    create: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput>;
};
export type RefundCreateManyOrderInputEnvelope = {
    data: Prisma.RefundCreateManyOrderInput | Prisma.RefundCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type RefundUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.RefundWhereUniqueInput;
    update: Prisma.XOR<Prisma.RefundUpdateWithoutOrderInput, Prisma.RefundUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.RefundCreateWithoutOrderInput, Prisma.RefundUncheckedCreateWithoutOrderInput>;
};
export type RefundUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.RefundWhereUniqueInput;
    data: Prisma.XOR<Prisma.RefundUpdateWithoutOrderInput, Prisma.RefundUncheckedUpdateWithoutOrderInput>;
};
export type RefundUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.RefundScalarWhereInput;
    data: Prisma.XOR<Prisma.RefundUpdateManyMutationInput, Prisma.RefundUncheckedUpdateManyWithoutOrderInput>;
};
export type RefundScalarWhereInput = {
    AND?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
    OR?: Prisma.RefundScalarWhereInput[];
    NOT?: Prisma.RefundScalarWhereInput | Prisma.RefundScalarWhereInput[];
    id?: Prisma.StringFilter<"Refund"> | string;
    orderId?: Prisma.StringFilter<"Refund"> | string;
    paymentId?: Prisma.StringFilter<"Refund"> | string;
    amount?: Prisma.DecimalFilter<"Refund"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"Refund"> | string;
    method?: Prisma.EnumRefundMethodFilter<"Refund"> | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFilter<"Refund"> | $Enums.RefundStatus;
    reason?: Prisma.StringFilter<"Refund"> | string;
    revokeAccess?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideWindow?: Prisma.BoolFilter<"Refund"> | boolean;
    overrideReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    gatewayRefundRef?: Prisma.StringNullableFilter<"Refund"> | string | null;
    externalReference?: Prisma.StringNullableFilter<"Refund"> | string | null;
    failureReason?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedById?: Prisma.StringFilter<"Refund"> | string;
    processedById?: Prisma.StringNullableFilter<"Refund"> | string | null;
    requestedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"Refund"> | Date | string | null;
    updatedAt?: Prisma.DateTimeFilter<"Refund"> | Date | string;
};
export type RefundCreateWithoutPaymentInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutRefundsInput;
    earnings?: Prisma.TeacherEarningCreateNestedManyWithoutRefundInput;
};
export type RefundUncheckedCreateWithoutPaymentInput = {
    id?: string;
    orderId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    earnings?: Prisma.TeacherEarningUncheckedCreateNestedManyWithoutRefundInput;
};
export type RefundCreateOrConnectWithoutPaymentInput = {
    where: Prisma.RefundWhereUniqueInput;
    create: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput>;
};
export type RefundCreateManyPaymentInputEnvelope = {
    data: Prisma.RefundCreateManyPaymentInput | Prisma.RefundCreateManyPaymentInput[];
    skipDuplicates?: boolean;
};
export type RefundUpsertWithWhereUniqueWithoutPaymentInput = {
    where: Prisma.RefundWhereUniqueInput;
    update: Prisma.XOR<Prisma.RefundUpdateWithoutPaymentInput, Prisma.RefundUncheckedUpdateWithoutPaymentInput>;
    create: Prisma.XOR<Prisma.RefundCreateWithoutPaymentInput, Prisma.RefundUncheckedCreateWithoutPaymentInput>;
};
export type RefundUpdateWithWhereUniqueWithoutPaymentInput = {
    where: Prisma.RefundWhereUniqueInput;
    data: Prisma.XOR<Prisma.RefundUpdateWithoutPaymentInput, Prisma.RefundUncheckedUpdateWithoutPaymentInput>;
};
export type RefundUpdateManyWithWhereWithoutPaymentInput = {
    where: Prisma.RefundScalarWhereInput;
    data: Prisma.XOR<Prisma.RefundUpdateManyMutationInput, Prisma.RefundUncheckedUpdateManyWithoutPaymentInput>;
};
export type RefundCreateWithoutEarningsInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutRefundsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutRefundsInput;
};
export type RefundUncheckedCreateWithoutEarningsInput = {
    id?: string;
    orderId: string;
    paymentId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
};
export type RefundCreateOrConnectWithoutEarningsInput = {
    where: Prisma.RefundWhereUniqueInput;
    create: Prisma.XOR<Prisma.RefundCreateWithoutEarningsInput, Prisma.RefundUncheckedCreateWithoutEarningsInput>;
};
export type RefundUpsertWithoutEarningsInput = {
    update: Prisma.XOR<Prisma.RefundUpdateWithoutEarningsInput, Prisma.RefundUncheckedUpdateWithoutEarningsInput>;
    create: Prisma.XOR<Prisma.RefundCreateWithoutEarningsInput, Prisma.RefundUncheckedCreateWithoutEarningsInput>;
    where?: Prisma.RefundWhereInput;
};
export type RefundUpdateToOneWithWhereWithoutEarningsInput = {
    where?: Prisma.RefundWhereInput;
    data: Prisma.XOR<Prisma.RefundUpdateWithoutEarningsInput, Prisma.RefundUncheckedUpdateWithoutEarningsInput>;
};
export type RefundUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutRefundsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutRefundsNestedInput;
};
export type RefundUncheckedUpdateWithoutEarningsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RefundCreateManyOrderInput = {
    id?: string;
    paymentId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
};
export type RefundUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutRefundsNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutRefundNestedInput;
};
export type RefundUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutRefundNestedInput;
};
export type RefundUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RefundCreateManyPaymentInput = {
    id?: string;
    orderId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    method?: $Enums.RefundMethod;
    status?: $Enums.RefundStatus;
    reason: string;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: string | null;
    gatewayRefundRef?: string | null;
    externalReference?: string | null;
    failureReason?: string | null;
    requestedById: string;
    processedById?: string | null;
    requestedAt?: Date | string;
    completedAt?: Date | string | null;
    updatedAt?: Date | string;
};
export type RefundUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutRefundsNestedInput;
    earnings?: Prisma.TeacherEarningUpdateManyWithoutRefundNestedInput;
};
export type RefundUncheckedUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    earnings?: Prisma.TeacherEarningUncheckedUpdateManyWithoutRefundNestedInput;
};
export type RefundUncheckedUpdateManyWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumRefundMethodFieldUpdateOperationsInput | $Enums.RefundMethod;
    status?: Prisma.EnumRefundStatusFieldUpdateOperationsInput | $Enums.RefundStatus;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    revokeAccess?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideWindow?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    overrideReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayRefundRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    externalReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedById?: Prisma.StringFieldUpdateOperationsInput | string;
    processedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type RefundCountOutputType
 */
export type RefundCountOutputType = {
    earnings: number;
};
export type RefundCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    earnings?: boolean | RefundCountOutputTypeCountEarningsArgs;
};
/**
 * RefundCountOutputType without action
 */
export type RefundCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefundCountOutputType
     */
    select?: Prisma.RefundCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RefundCountOutputType without action
 */
export type RefundCountOutputTypeCountEarningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherEarningWhereInput;
};
export type RefundSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    paymentId?: boolean;
    amount?: boolean;
    currency?: boolean;
    method?: boolean;
    status?: boolean;
    reason?: boolean;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: boolean;
    gatewayRefundRef?: boolean;
    externalReference?: boolean;
    failureReason?: boolean;
    requestedById?: boolean;
    processedById?: boolean;
    requestedAt?: boolean;
    completedAt?: boolean;
    updatedAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    earnings?: boolean | Prisma.Refund$earningsArgs<ExtArgs>;
    _count?: boolean | Prisma.RefundCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["refund"]>;
export type RefundSelectScalar = {
    id?: boolean;
    orderId?: boolean;
    paymentId?: boolean;
    amount?: boolean;
    currency?: boolean;
    method?: boolean;
    status?: boolean;
    reason?: boolean;
    revokeAccess?: boolean;
    overrideWindow?: boolean;
    overrideReason?: boolean;
    gatewayRefundRef?: boolean;
    externalReference?: boolean;
    failureReason?: boolean;
    requestedById?: boolean;
    processedById?: boolean;
    requestedAt?: boolean;
    completedAt?: boolean;
    updatedAt?: boolean;
};
export type RefundOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderId" | "paymentId" | "amount" | "currency" | "method" | "status" | "reason" | "revokeAccess" | "overrideWindow" | "overrideReason" | "gatewayRefundRef" | "externalReference" | "failureReason" | "requestedById" | "processedById" | "requestedAt" | "completedAt" | "updatedAt", ExtArgs["result"]["refund"]>;
export type RefundInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    earnings?: boolean | Prisma.Refund$earningsArgs<ExtArgs>;
    _count?: boolean | Prisma.RefundCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $RefundPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Refund";
    objects: {
        order: Prisma.$OrderPayload<ExtArgs>;
        payment: Prisma.$PaymentPayload<ExtArgs>;
        earnings: Prisma.$TeacherEarningPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        orderId: string;
        paymentId: string;
        amount: runtime.Decimal;
        currency: string;
        method: $Enums.RefundMethod;
        status: $Enums.RefundStatus;
        reason: string;
        /**
         * Revoke course access when the refund completes.
         */
        revokeAccess: boolean;
        /**
         * Past the refund window (decision #4: 7 days) only with an override reason.
         */
        overrideWindow: boolean;
        overrideReason: string | null;
        gatewayRefundRef: string | null;
        externalReference: string | null;
        failureReason: string | null;
        requestedById: string;
        processedById: string | null;
        requestedAt: Date;
        completedAt: Date | null;
        updatedAt: Date;
    }, ExtArgs["result"]["refund"]>;
    composites: {};
};
export type RefundGetPayload<S extends boolean | null | undefined | RefundDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RefundPayload, S>;
export type RefundCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RefundFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RefundCountAggregateInputType | true;
};
export interface RefundDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Refund'];
        meta: {
            name: 'Refund';
        };
    };
    /**
     * Find zero or one Refund that matches the filter.
     * @param {RefundFindUniqueArgs} args - Arguments to find a Refund
     * @example
     * // Get one Refund
     * const refund = await prisma.refund.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefundFindUniqueArgs>(args: Prisma.SelectSubset<T, RefundFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Refund that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RefundFindUniqueOrThrowArgs} args - Arguments to find a Refund
     * @example
     * // Get one Refund
     * const refund = await prisma.refund.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefundFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RefundFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Refund that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundFindFirstArgs} args - Arguments to find a Refund
     * @example
     * // Get one Refund
     * const refund = await prisma.refund.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefundFindFirstArgs>(args?: Prisma.SelectSubset<T, RefundFindFirstArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Refund that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundFindFirstOrThrowArgs} args - Arguments to find a Refund
     * @example
     * // Get one Refund
     * const refund = await prisma.refund.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefundFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RefundFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Refunds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Refunds
     * const refunds = await prisma.refund.findMany()
     *
     * // Get first 10 Refunds
     * const refunds = await prisma.refund.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const refundWithIdOnly = await prisma.refund.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RefundFindManyArgs>(args?: Prisma.SelectSubset<T, RefundFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Refund.
     * @param {RefundCreateArgs} args - Arguments to create a Refund.
     * @example
     * // Create one Refund
     * const Refund = await prisma.refund.create({
     *   data: {
     *     // ... data to create a Refund
     *   }
     * })
     *
     */
    create<T extends RefundCreateArgs>(args: Prisma.SelectSubset<T, RefundCreateArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Refunds.
     * @param {RefundCreateManyArgs} args - Arguments to create many Refunds.
     * @example
     * // Create many Refunds
     * const refund = await prisma.refund.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RefundCreateManyArgs>(args?: Prisma.SelectSubset<T, RefundCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a Refund.
     * @param {RefundDeleteArgs} args - Arguments to delete one Refund.
     * @example
     * // Delete one Refund
     * const Refund = await prisma.refund.delete({
     *   where: {
     *     // ... filter to delete one Refund
     *   }
     * })
     *
     */
    delete<T extends RefundDeleteArgs>(args: Prisma.SelectSubset<T, RefundDeleteArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Refund.
     * @param {RefundUpdateArgs} args - Arguments to update one Refund.
     * @example
     * // Update one Refund
     * const refund = await prisma.refund.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RefundUpdateArgs>(args: Prisma.SelectSubset<T, RefundUpdateArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Refunds.
     * @param {RefundDeleteManyArgs} args - Arguments to filter Refunds to delete.
     * @example
     * // Delete a few Refunds
     * const { count } = await prisma.refund.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RefundDeleteManyArgs>(args?: Prisma.SelectSubset<T, RefundDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Refunds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Refunds
     * const refund = await prisma.refund.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RefundUpdateManyArgs>(args: Prisma.SelectSubset<T, RefundUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one Refund.
     * @param {RefundUpsertArgs} args - Arguments to update or create a Refund.
     * @example
     * // Update or create a Refund
     * const refund = await prisma.refund.upsert({
     *   create: {
     *     // ... data to create a Refund
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Refund we want to update
     *   }
     * })
     */
    upsert<T extends RefundUpsertArgs>(args: Prisma.SelectSubset<T, RefundUpsertArgs<ExtArgs>>): Prisma.Prisma__RefundClient<runtime.Types.Result.GetResult<Prisma.$RefundPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Refunds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundCountArgs} args - Arguments to filter Refunds to count.
     * @example
     * // Count the number of Refunds
     * const count = await prisma.refund.count({
     *   where: {
     *     // ... the filter for the Refunds we want to count
     *   }
     * })
    **/
    count<T extends RefundCountArgs>(args?: Prisma.Subset<T, RefundCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RefundCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Refund.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RefundAggregateArgs>(args: Prisma.Subset<T, RefundAggregateArgs>): Prisma.PrismaPromise<GetRefundAggregateType<T>>;
    /**
     * Group by Refund.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefundGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RefundGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RefundGroupByArgs['orderBy'];
    } : {
        orderBy?: RefundGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RefundGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefundGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Refund model
     */
    readonly fields: RefundFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Refund.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RefundClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    payment<T extends Prisma.PaymentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PaymentDefaultArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    earnings<T extends Prisma.Refund$earningsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Refund$earningsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherEarningPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Refund model
 */
export interface RefundFieldRefs {
    readonly id: Prisma.FieldRef<"Refund", 'String'>;
    readonly orderId: Prisma.FieldRef<"Refund", 'String'>;
    readonly paymentId: Prisma.FieldRef<"Refund", 'String'>;
    readonly amount: Prisma.FieldRef<"Refund", 'Decimal'>;
    readonly currency: Prisma.FieldRef<"Refund", 'String'>;
    readonly method: Prisma.FieldRef<"Refund", 'RefundMethod'>;
    readonly status: Prisma.FieldRef<"Refund", 'RefundStatus'>;
    readonly reason: Prisma.FieldRef<"Refund", 'String'>;
    readonly revokeAccess: Prisma.FieldRef<"Refund", 'Boolean'>;
    readonly overrideWindow: Prisma.FieldRef<"Refund", 'Boolean'>;
    readonly overrideReason: Prisma.FieldRef<"Refund", 'String'>;
    readonly gatewayRefundRef: Prisma.FieldRef<"Refund", 'String'>;
    readonly externalReference: Prisma.FieldRef<"Refund", 'String'>;
    readonly failureReason: Prisma.FieldRef<"Refund", 'String'>;
    readonly requestedById: Prisma.FieldRef<"Refund", 'String'>;
    readonly processedById: Prisma.FieldRef<"Refund", 'String'>;
    readonly requestedAt: Prisma.FieldRef<"Refund", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"Refund", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Refund", 'DateTime'>;
}
/**
 * Refund findUnique
 */
export type RefundFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Refund to fetch.
     */
    where: Prisma.RefundWhereUniqueInput;
};
/**
 * Refund findUniqueOrThrow
 */
export type RefundFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Refund to fetch.
     */
    where: Prisma.RefundWhereUniqueInput;
};
/**
 * Refund findFirst
 */
export type RefundFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Refund to fetch.
     */
    where?: Prisma.RefundWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Refunds to fetch.
     */
    orderBy?: Prisma.RefundOrderByWithRelationInput | Prisma.RefundOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Refunds.
     */
    cursor?: Prisma.RefundWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Refunds from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Refunds.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Refunds.
     */
    distinct?: Prisma.RefundScalarFieldEnum | Prisma.RefundScalarFieldEnum[];
};
/**
 * Refund findFirstOrThrow
 */
export type RefundFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Refund to fetch.
     */
    where?: Prisma.RefundWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Refunds to fetch.
     */
    orderBy?: Prisma.RefundOrderByWithRelationInput | Prisma.RefundOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Refunds.
     */
    cursor?: Prisma.RefundWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Refunds from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Refunds.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Refunds.
     */
    distinct?: Prisma.RefundScalarFieldEnum | Prisma.RefundScalarFieldEnum[];
};
/**
 * Refund findMany
 */
export type RefundFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Refunds to fetch.
     */
    where?: Prisma.RefundWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Refunds to fetch.
     */
    orderBy?: Prisma.RefundOrderByWithRelationInput | Prisma.RefundOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Refunds.
     */
    cursor?: Prisma.RefundWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Refunds from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Refunds.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Refunds.
     */
    distinct?: Prisma.RefundScalarFieldEnum | Prisma.RefundScalarFieldEnum[];
};
/**
 * Refund create
 */
export type RefundCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Refund.
     */
    data: Prisma.XOR<Prisma.RefundCreateInput, Prisma.RefundUncheckedCreateInput>;
};
/**
 * Refund createMany
 */
export type RefundCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Refunds.
     */
    data: Prisma.RefundCreateManyInput | Prisma.RefundCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Refund update
 */
export type RefundUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Refund.
     */
    data: Prisma.XOR<Prisma.RefundUpdateInput, Prisma.RefundUncheckedUpdateInput>;
    /**
     * Choose, which Refund to update.
     */
    where: Prisma.RefundWhereUniqueInput;
};
/**
 * Refund updateMany
 */
export type RefundUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Refunds.
     */
    data: Prisma.XOR<Prisma.RefundUpdateManyMutationInput, Prisma.RefundUncheckedUpdateManyInput>;
    /**
     * Filter which Refunds to update
     */
    where?: Prisma.RefundWhereInput;
    /**
     * Limit how many Refunds to update.
     */
    limit?: number;
};
/**
 * Refund upsert
 */
export type RefundUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Refund to update in case it exists.
     */
    where: Prisma.RefundWhereUniqueInput;
    /**
     * In case the Refund found by the `where` argument doesn't exist, create a new Refund with this data.
     */
    create: Prisma.XOR<Prisma.RefundCreateInput, Prisma.RefundUncheckedCreateInput>;
    /**
     * In case the Refund was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RefundUpdateInput, Prisma.RefundUncheckedUpdateInput>;
};
/**
 * Refund delete
 */
export type RefundDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Refund to delete.
     */
    where: Prisma.RefundWhereUniqueInput;
};
/**
 * Refund deleteMany
 */
export type RefundDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Refunds to delete
     */
    where?: Prisma.RefundWhereInput;
    /**
     * Limit how many Refunds to delete.
     */
    limit?: number;
};
/**
 * Refund.earnings
 */
export type Refund$earningsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Refund without action
 */
export type RefundDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
