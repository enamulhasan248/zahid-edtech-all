import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model PaymentGatewayEvent
 * Raw SSLCommerz traffic, stored BEFORE processing. Only the processing
 * columns may change afterwards (trigger).
 */
export type PaymentGatewayEventModel = runtime.Types.Result.DefaultSelection<Prisma.$PaymentGatewayEventPayload>;
export type AggregatePaymentGatewayEvent = {
    _count: PaymentGatewayEventCountAggregateOutputType | null;
    _avg: PaymentGatewayEventAvgAggregateOutputType | null;
    _sum: PaymentGatewayEventSumAggregateOutputType | null;
    _min: PaymentGatewayEventMinAggregateOutputType | null;
    _max: PaymentGatewayEventMaxAggregateOutputType | null;
};
export type PaymentGatewayEventAvgAggregateOutputType = {
    id: number | null;
    amount: runtime.Decimal | null;
    httpStatus: number | null;
};
export type PaymentGatewayEventSumAggregateOutputType = {
    id: bigint | null;
    amount: runtime.Decimal | null;
    httpStatus: number | null;
};
export type PaymentGatewayEventMinAggregateOutputType = {
    id: bigint | null;
    eventType: $Enums.GatewayEventType | null;
    paymentId: string | null;
    tranId: string | null;
    valId: string | null;
    gatewayStatus: string | null;
    amount: runtime.Decimal | null;
    signatureValid: boolean | null;
    dedupeKey: string | null;
    httpStatus: number | null;
    ip: string | null;
    processingOutcome: $Enums.GatewayProcessOutcome | null;
    processingError: string | null;
    receivedAt: Date | null;
    processedAt: Date | null;
};
export type PaymentGatewayEventMaxAggregateOutputType = {
    id: bigint | null;
    eventType: $Enums.GatewayEventType | null;
    paymentId: string | null;
    tranId: string | null;
    valId: string | null;
    gatewayStatus: string | null;
    amount: runtime.Decimal | null;
    signatureValid: boolean | null;
    dedupeKey: string | null;
    httpStatus: number | null;
    ip: string | null;
    processingOutcome: $Enums.GatewayProcessOutcome | null;
    processingError: string | null;
    receivedAt: Date | null;
    processedAt: Date | null;
};
export type PaymentGatewayEventCountAggregateOutputType = {
    id: number;
    eventType: number;
    paymentId: number;
    tranId: number;
    valId: number;
    gatewayStatus: number;
    amount: number;
    signatureValid: number;
    dedupeKey: number;
    payload: number;
    httpStatus: number;
    ip: number;
    processingOutcome: number;
    processingError: number;
    receivedAt: number;
    processedAt: number;
    _all: number;
};
export type PaymentGatewayEventAvgAggregateInputType = {
    id?: true;
    amount?: true;
    httpStatus?: true;
};
export type PaymentGatewayEventSumAggregateInputType = {
    id?: true;
    amount?: true;
    httpStatus?: true;
};
export type PaymentGatewayEventMinAggregateInputType = {
    id?: true;
    eventType?: true;
    paymentId?: true;
    tranId?: true;
    valId?: true;
    gatewayStatus?: true;
    amount?: true;
    signatureValid?: true;
    dedupeKey?: true;
    httpStatus?: true;
    ip?: true;
    processingOutcome?: true;
    processingError?: true;
    receivedAt?: true;
    processedAt?: true;
};
export type PaymentGatewayEventMaxAggregateInputType = {
    id?: true;
    eventType?: true;
    paymentId?: true;
    tranId?: true;
    valId?: true;
    gatewayStatus?: true;
    amount?: true;
    signatureValid?: true;
    dedupeKey?: true;
    httpStatus?: true;
    ip?: true;
    processingOutcome?: true;
    processingError?: true;
    receivedAt?: true;
    processedAt?: true;
};
export type PaymentGatewayEventCountAggregateInputType = {
    id?: true;
    eventType?: true;
    paymentId?: true;
    tranId?: true;
    valId?: true;
    gatewayStatus?: true;
    amount?: true;
    signatureValid?: true;
    dedupeKey?: true;
    payload?: true;
    httpStatus?: true;
    ip?: true;
    processingOutcome?: true;
    processingError?: true;
    receivedAt?: true;
    processedAt?: true;
    _all?: true;
};
export type PaymentGatewayEventAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentGatewayEvent to aggregate.
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: Prisma.PaymentGatewayEventOrderByWithRelationInput | Prisma.PaymentGatewayEventOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.PaymentGatewayEventWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned PaymentGatewayEvents
    **/
    _count?: true | PaymentGatewayEventCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PaymentGatewayEventAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PaymentGatewayEventSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PaymentGatewayEventMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PaymentGatewayEventMaxAggregateInputType;
};
export type GetPaymentGatewayEventAggregateType<T extends PaymentGatewayEventAggregateArgs> = {
    [P in keyof T & keyof AggregatePaymentGatewayEvent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePaymentGatewayEvent[P]> : Prisma.GetScalarType<T[P], AggregatePaymentGatewayEvent[P]>;
};
export type PaymentGatewayEventGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentGatewayEventWhereInput;
    orderBy?: Prisma.PaymentGatewayEventOrderByWithAggregationInput | Prisma.PaymentGatewayEventOrderByWithAggregationInput[];
    by: Prisma.PaymentGatewayEventScalarFieldEnum[] | Prisma.PaymentGatewayEventScalarFieldEnum;
    having?: Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PaymentGatewayEventCountAggregateInputType | true;
    _avg?: PaymentGatewayEventAvgAggregateInputType;
    _sum?: PaymentGatewayEventSumAggregateInputType;
    _min?: PaymentGatewayEventMinAggregateInputType;
    _max?: PaymentGatewayEventMaxAggregateInputType;
};
export type PaymentGatewayEventGroupByOutputType = {
    id: bigint;
    eventType: $Enums.GatewayEventType;
    paymentId: string | null;
    tranId: string | null;
    valId: string | null;
    gatewayStatus: string | null;
    amount: runtime.Decimal | null;
    signatureValid: boolean | null;
    dedupeKey: string;
    payload: runtime.JsonValue;
    httpStatus: number | null;
    ip: string | null;
    processingOutcome: $Enums.GatewayProcessOutcome;
    processingError: string | null;
    receivedAt: Date;
    processedAt: Date | null;
    _count: PaymentGatewayEventCountAggregateOutputType | null;
    _avg: PaymentGatewayEventAvgAggregateOutputType | null;
    _sum: PaymentGatewayEventSumAggregateOutputType | null;
    _min: PaymentGatewayEventMinAggregateOutputType | null;
    _max: PaymentGatewayEventMaxAggregateOutputType | null;
};
export type GetPaymentGatewayEventGroupByPayload<T extends PaymentGatewayEventGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PaymentGatewayEventGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PaymentGatewayEventGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PaymentGatewayEventGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PaymentGatewayEventGroupByOutputType[P]>;
}>>;
export type PaymentGatewayEventWhereInput = {
    AND?: Prisma.PaymentGatewayEventWhereInput | Prisma.PaymentGatewayEventWhereInput[];
    OR?: Prisma.PaymentGatewayEventWhereInput[];
    NOT?: Prisma.PaymentGatewayEventWhereInput | Prisma.PaymentGatewayEventWhereInput[];
    id?: Prisma.BigIntFilter<"PaymentGatewayEvent"> | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeFilter<"PaymentGatewayEvent"> | $Enums.GatewayEventType;
    paymentId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    tranId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    valId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    gatewayStatus?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    amount?: Prisma.DecimalNullableFilter<"PaymentGatewayEvent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.BoolNullableFilter<"PaymentGatewayEvent"> | boolean | null;
    dedupeKey?: Prisma.StringFilter<"PaymentGatewayEvent"> | string;
    payload?: Prisma.JsonFilter<"PaymentGatewayEvent">;
    httpStatus?: Prisma.IntNullableFilter<"PaymentGatewayEvent"> | number | null;
    ip?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFilter<"PaymentGatewayEvent"> | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    receivedAt?: Prisma.DateTimeFilter<"PaymentGatewayEvent"> | Date | string;
    processedAt?: Prisma.DateTimeNullableFilter<"PaymentGatewayEvent"> | Date | string | null;
};
export type PaymentGatewayEventOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    tranId?: Prisma.SortOrderInput | Prisma.SortOrder;
    valId?: Prisma.SortOrderInput | Prisma.SortOrder;
    gatewayStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrderInput | Prisma.SortOrder;
    signatureValid?: Prisma.SortOrderInput | Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    processingOutcome?: Prisma.SortOrder;
    processingError?: Prisma.SortOrderInput | Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    processedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _relevance?: Prisma.PaymentGatewayEventOrderByRelevanceInput;
};
export type PaymentGatewayEventWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    dedupeKey?: string;
    AND?: Prisma.PaymentGatewayEventWhereInput | Prisma.PaymentGatewayEventWhereInput[];
    OR?: Prisma.PaymentGatewayEventWhereInput[];
    NOT?: Prisma.PaymentGatewayEventWhereInput | Prisma.PaymentGatewayEventWhereInput[];
    eventType?: Prisma.EnumGatewayEventTypeFilter<"PaymentGatewayEvent"> | $Enums.GatewayEventType;
    paymentId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    tranId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    valId?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    gatewayStatus?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    amount?: Prisma.DecimalNullableFilter<"PaymentGatewayEvent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.BoolNullableFilter<"PaymentGatewayEvent"> | boolean | null;
    payload?: Prisma.JsonFilter<"PaymentGatewayEvent">;
    httpStatus?: Prisma.IntNullableFilter<"PaymentGatewayEvent"> | number | null;
    ip?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFilter<"PaymentGatewayEvent"> | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.StringNullableFilter<"PaymentGatewayEvent"> | string | null;
    receivedAt?: Prisma.DateTimeFilter<"PaymentGatewayEvent"> | Date | string;
    processedAt?: Prisma.DateTimeNullableFilter<"PaymentGatewayEvent"> | Date | string | null;
}, "id" | "dedupeKey">;
export type PaymentGatewayEventOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    tranId?: Prisma.SortOrderInput | Prisma.SortOrder;
    valId?: Prisma.SortOrderInput | Prisma.SortOrder;
    gatewayStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrderInput | Prisma.SortOrder;
    signatureValid?: Prisma.SortOrderInput | Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    processingOutcome?: Prisma.SortOrder;
    processingError?: Prisma.SortOrderInput | Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    processedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PaymentGatewayEventCountOrderByAggregateInput;
    _avg?: Prisma.PaymentGatewayEventAvgOrderByAggregateInput;
    _max?: Prisma.PaymentGatewayEventMaxOrderByAggregateInput;
    _min?: Prisma.PaymentGatewayEventMinOrderByAggregateInput;
    _sum?: Prisma.PaymentGatewayEventSumOrderByAggregateInput;
};
export type PaymentGatewayEventScalarWhereWithAggregatesInput = {
    AND?: Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput | Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput[];
    OR?: Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput | Prisma.PaymentGatewayEventScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"PaymentGatewayEvent"> | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeWithAggregatesFilter<"PaymentGatewayEvent"> | $Enums.GatewayEventType;
    paymentId?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    tranId?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    valId?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    gatewayStatus?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    amount?: Prisma.DecimalNullableWithAggregatesFilter<"PaymentGatewayEvent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.BoolNullableWithAggregatesFilter<"PaymentGatewayEvent"> | boolean | null;
    dedupeKey?: Prisma.StringWithAggregatesFilter<"PaymentGatewayEvent"> | string;
    payload?: Prisma.JsonWithAggregatesFilter<"PaymentGatewayEvent">;
    httpStatus?: Prisma.IntNullableWithAggregatesFilter<"PaymentGatewayEvent"> | number | null;
    ip?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeWithAggregatesFilter<"PaymentGatewayEvent"> | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.StringNullableWithAggregatesFilter<"PaymentGatewayEvent"> | string | null;
    receivedAt?: Prisma.DateTimeWithAggregatesFilter<"PaymentGatewayEvent"> | Date | string;
    processedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PaymentGatewayEvent"> | Date | string | null;
};
export type PaymentGatewayEventCreateInput = {
    id?: bigint | number;
    eventType: $Enums.GatewayEventType;
    paymentId?: string | null;
    tranId?: string | null;
    valId?: string | null;
    gatewayStatus?: string | null;
    amount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: boolean | null;
    dedupeKey: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: number | null;
    ip?: string | null;
    processingOutcome?: $Enums.GatewayProcessOutcome;
    processingError?: string | null;
    receivedAt?: Date | string;
    processedAt?: Date | string | null;
};
export type PaymentGatewayEventUncheckedCreateInput = {
    id?: bigint | number;
    eventType: $Enums.GatewayEventType;
    paymentId?: string | null;
    tranId?: string | null;
    valId?: string | null;
    gatewayStatus?: string | null;
    amount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: boolean | null;
    dedupeKey: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: number | null;
    ip?: string | null;
    processingOutcome?: $Enums.GatewayProcessOutcome;
    processingError?: string | null;
    receivedAt?: Date | string;
    processedAt?: Date | string | null;
};
export type PaymentGatewayEventUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeFieldUpdateOperationsInput | $Enums.GatewayEventType;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tranId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    valId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFieldUpdateOperationsInput | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    processedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentGatewayEventUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeFieldUpdateOperationsInput | $Enums.GatewayEventType;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tranId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    valId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFieldUpdateOperationsInput | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    processedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentGatewayEventCreateManyInput = {
    id?: bigint | number;
    eventType: $Enums.GatewayEventType;
    paymentId?: string | null;
    tranId?: string | null;
    valId?: string | null;
    gatewayStatus?: string | null;
    amount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: boolean | null;
    dedupeKey: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: number | null;
    ip?: string | null;
    processingOutcome?: $Enums.GatewayProcessOutcome;
    processingError?: string | null;
    receivedAt?: Date | string;
    processedAt?: Date | string | null;
};
export type PaymentGatewayEventUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeFieldUpdateOperationsInput | $Enums.GatewayEventType;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tranId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    valId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFieldUpdateOperationsInput | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    processedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentGatewayEventUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    eventType?: Prisma.EnumGatewayEventTypeFieldUpdateOperationsInput | $Enums.GatewayEventType;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tranId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    valId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gatewayStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    signatureValid?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    dedupeKey?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    httpStatus?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    processingOutcome?: Prisma.EnumGatewayProcessOutcomeFieldUpdateOperationsInput | $Enums.GatewayProcessOutcome;
    processingError?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receivedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    processedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PaymentGatewayEventOrderByRelevanceInput = {
    fields: Prisma.PaymentGatewayEventOrderByRelevanceFieldEnum | Prisma.PaymentGatewayEventOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PaymentGatewayEventCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    tranId?: Prisma.SortOrder;
    valId?: Prisma.SortOrder;
    gatewayStatus?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    signatureValid?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    processingOutcome?: Prisma.SortOrder;
    processingError?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    processedAt?: Prisma.SortOrder;
};
export type PaymentGatewayEventAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrder;
};
export type PaymentGatewayEventMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    tranId?: Prisma.SortOrder;
    valId?: Prisma.SortOrder;
    gatewayStatus?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    signatureValid?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    processingOutcome?: Prisma.SortOrder;
    processingError?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    processedAt?: Prisma.SortOrder;
};
export type PaymentGatewayEventMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    tranId?: Prisma.SortOrder;
    valId?: Prisma.SortOrder;
    gatewayStatus?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    signatureValid?: Prisma.SortOrder;
    dedupeKey?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    processingOutcome?: Prisma.SortOrder;
    processingError?: Prisma.SortOrder;
    receivedAt?: Prisma.SortOrder;
    processedAt?: Prisma.SortOrder;
};
export type PaymentGatewayEventSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    httpStatus?: Prisma.SortOrder;
};
export type EnumGatewayEventTypeFieldUpdateOperationsInput = {
    set?: $Enums.GatewayEventType;
};
export type EnumGatewayProcessOutcomeFieldUpdateOperationsInput = {
    set?: $Enums.GatewayProcessOutcome;
};
export type PaymentGatewayEventSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    eventType?: boolean;
    paymentId?: boolean;
    tranId?: boolean;
    valId?: boolean;
    gatewayStatus?: boolean;
    amount?: boolean;
    signatureValid?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    httpStatus?: boolean;
    ip?: boolean;
    processingOutcome?: boolean;
    processingError?: boolean;
    receivedAt?: boolean;
    processedAt?: boolean;
}, ExtArgs["result"]["paymentGatewayEvent"]>;
export type PaymentGatewayEventSelectScalar = {
    id?: boolean;
    eventType?: boolean;
    paymentId?: boolean;
    tranId?: boolean;
    valId?: boolean;
    gatewayStatus?: boolean;
    amount?: boolean;
    signatureValid?: boolean;
    dedupeKey?: boolean;
    payload?: boolean;
    httpStatus?: boolean;
    ip?: boolean;
    processingOutcome?: boolean;
    processingError?: boolean;
    receivedAt?: boolean;
    processedAt?: boolean;
};
export type PaymentGatewayEventOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "eventType" | "paymentId" | "tranId" | "valId" | "gatewayStatus" | "amount" | "signatureValid" | "dedupeKey" | "payload" | "httpStatus" | "ip" | "processingOutcome" | "processingError" | "receivedAt" | "processedAt", ExtArgs["result"]["paymentGatewayEvent"]>;
export type $PaymentGatewayEventPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PaymentGatewayEvent";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        eventType: $Enums.GatewayEventType;
        paymentId: string | null;
        tranId: string | null;
        valId: string | null;
        gatewayStatus: string | null;
        amount: runtime.Decimal | null;
        /**
         * verify_sign / verify_key check result for IPNs and redirects.
         */
        signatureValid: boolean | null;
        /**
         * sha256 of the canonical payload → a repeated IPN is stored once.
         */
        dedupeKey: string;
        /**
         * Secrets (store_passwd) stripped before insert.
         */
        payload: runtime.JsonValue;
        httpStatus: number | null;
        ip: string | null;
        processingOutcome: $Enums.GatewayProcessOutcome;
        processingError: string | null;
        receivedAt: Date;
        processedAt: Date | null;
    }, ExtArgs["result"]["paymentGatewayEvent"]>;
    composites: {};
};
export type PaymentGatewayEventGetPayload<S extends boolean | null | undefined | PaymentGatewayEventDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload, S>;
export type PaymentGatewayEventCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PaymentGatewayEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PaymentGatewayEventCountAggregateInputType | true;
};
export interface PaymentGatewayEventDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PaymentGatewayEvent'];
        meta: {
            name: 'PaymentGatewayEvent';
        };
    };
    /**
     * Find zero or one PaymentGatewayEvent that matches the filter.
     * @param {PaymentGatewayEventFindUniqueArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentGatewayEventFindUniqueArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one PaymentGatewayEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentGatewayEventFindUniqueOrThrowArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentGatewayEventFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PaymentGatewayEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindFirstArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentGatewayEventFindFirstArgs>(args?: Prisma.SelectSubset<T, PaymentGatewayEventFindFirstArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first PaymentGatewayEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindFirstOrThrowArgs} args - Arguments to find a PaymentGatewayEvent
     * @example
     * // Get one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentGatewayEventFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more PaymentGatewayEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaymentGatewayEvents
     * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany()
     *
     * // Get first 10 PaymentGatewayEvents
     * const paymentGatewayEvents = await prisma.paymentGatewayEvent.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const paymentGatewayEventWithIdOnly = await prisma.paymentGatewayEvent.findMany({ select: { id: true } })
     *
     */
    findMany<T extends PaymentGatewayEventFindManyArgs>(args?: Prisma.SelectSubset<T, PaymentGatewayEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a PaymentGatewayEvent.
     * @param {PaymentGatewayEventCreateArgs} args - Arguments to create a PaymentGatewayEvent.
     * @example
     * // Create one PaymentGatewayEvent
     * const PaymentGatewayEvent = await prisma.paymentGatewayEvent.create({
     *   data: {
     *     // ... data to create a PaymentGatewayEvent
     *   }
     * })
     *
     */
    create<T extends PaymentGatewayEventCreateArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventCreateArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many PaymentGatewayEvents.
     * @param {PaymentGatewayEventCreateManyArgs} args - Arguments to create many PaymentGatewayEvents.
     * @example
     * // Create many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends PaymentGatewayEventCreateManyArgs>(args?: Prisma.SelectSubset<T, PaymentGatewayEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a PaymentGatewayEvent.
     * @param {PaymentGatewayEventDeleteArgs} args - Arguments to delete one PaymentGatewayEvent.
     * @example
     * // Delete one PaymentGatewayEvent
     * const PaymentGatewayEvent = await prisma.paymentGatewayEvent.delete({
     *   where: {
     *     // ... filter to delete one PaymentGatewayEvent
     *   }
     * })
     *
     */
    delete<T extends PaymentGatewayEventDeleteArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventDeleteArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one PaymentGatewayEvent.
     * @param {PaymentGatewayEventUpdateArgs} args - Arguments to update one PaymentGatewayEvent.
     * @example
     * // Update one PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends PaymentGatewayEventUpdateArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventUpdateArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more PaymentGatewayEvents.
     * @param {PaymentGatewayEventDeleteManyArgs} args - Arguments to filter PaymentGatewayEvents to delete.
     * @example
     * // Delete a few PaymentGatewayEvents
     * const { count } = await prisma.paymentGatewayEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends PaymentGatewayEventDeleteManyArgs>(args?: Prisma.SelectSubset<T, PaymentGatewayEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more PaymentGatewayEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaymentGatewayEvents
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends PaymentGatewayEventUpdateManyArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one PaymentGatewayEvent.
     * @param {PaymentGatewayEventUpsertArgs} args - Arguments to update or create a PaymentGatewayEvent.
     * @example
     * // Update or create a PaymentGatewayEvent
     * const paymentGatewayEvent = await prisma.paymentGatewayEvent.upsert({
     *   create: {
     *     // ... data to create a PaymentGatewayEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaymentGatewayEvent we want to update
     *   }
     * })
     */
    upsert<T extends PaymentGatewayEventUpsertArgs>(args: Prisma.SelectSubset<T, PaymentGatewayEventUpsertArgs<ExtArgs>>): Prisma.Prisma__PaymentGatewayEventClient<runtime.Types.Result.GetResult<Prisma.$PaymentGatewayEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of PaymentGatewayEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventCountArgs} args - Arguments to filter PaymentGatewayEvents to count.
     * @example
     * // Count the number of PaymentGatewayEvents
     * const count = await prisma.paymentGatewayEvent.count({
     *   where: {
     *     // ... the filter for the PaymentGatewayEvents we want to count
     *   }
     * })
    **/
    count<T extends PaymentGatewayEventCountArgs>(args?: Prisma.Subset<T, PaymentGatewayEventCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PaymentGatewayEventCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a PaymentGatewayEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaymentGatewayEventAggregateArgs>(args: Prisma.Subset<T, PaymentGatewayEventAggregateArgs>): Prisma.PrismaPromise<GetPaymentGatewayEventAggregateType<T>>;
    /**
     * Group by PaymentGatewayEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGatewayEventGroupByArgs} args - Group by arguments.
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
    groupBy<T extends PaymentGatewayEventGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PaymentGatewayEventGroupByArgs['orderBy'];
    } : {
        orderBy?: PaymentGatewayEventGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PaymentGatewayEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGatewayEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the PaymentGatewayEvent model
     */
    readonly fields: PaymentGatewayEventFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for PaymentGatewayEvent.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__PaymentGatewayEventClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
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
 * Fields of the PaymentGatewayEvent model
 */
export interface PaymentGatewayEventFieldRefs {
    readonly id: Prisma.FieldRef<"PaymentGatewayEvent", 'BigInt'>;
    readonly eventType: Prisma.FieldRef<"PaymentGatewayEvent", 'GatewayEventType'>;
    readonly paymentId: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly tranId: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly valId: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly gatewayStatus: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly amount: Prisma.FieldRef<"PaymentGatewayEvent", 'Decimal'>;
    readonly signatureValid: Prisma.FieldRef<"PaymentGatewayEvent", 'Boolean'>;
    readonly dedupeKey: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly payload: Prisma.FieldRef<"PaymentGatewayEvent", 'Json'>;
    readonly httpStatus: Prisma.FieldRef<"PaymentGatewayEvent", 'Int'>;
    readonly ip: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly processingOutcome: Prisma.FieldRef<"PaymentGatewayEvent", 'GatewayProcessOutcome'>;
    readonly processingError: Prisma.FieldRef<"PaymentGatewayEvent", 'String'>;
    readonly receivedAt: Prisma.FieldRef<"PaymentGatewayEvent", 'DateTime'>;
    readonly processedAt: Prisma.FieldRef<"PaymentGatewayEvent", 'DateTime'>;
}
/**
 * PaymentGatewayEvent findUnique
 */
export type PaymentGatewayEventFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where: Prisma.PaymentGatewayEventWhereUniqueInput;
};
/**
 * PaymentGatewayEvent findUniqueOrThrow
 */
export type PaymentGatewayEventFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where: Prisma.PaymentGatewayEventWhereUniqueInput;
};
/**
 * PaymentGatewayEvent findFirst
 */
export type PaymentGatewayEventFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: Prisma.PaymentGatewayEventOrderByWithRelationInput | Prisma.PaymentGatewayEventOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PaymentGatewayEvents.
     */
    cursor?: Prisma.PaymentGatewayEventWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PaymentGatewayEvents.
     */
    distinct?: Prisma.PaymentGatewayEventScalarFieldEnum | Prisma.PaymentGatewayEventScalarFieldEnum[];
};
/**
 * PaymentGatewayEvent findFirstOrThrow
 */
export type PaymentGatewayEventFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter, which PaymentGatewayEvent to fetch.
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: Prisma.PaymentGatewayEventOrderByWithRelationInput | Prisma.PaymentGatewayEventOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for PaymentGatewayEvents.
     */
    cursor?: Prisma.PaymentGatewayEventWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PaymentGatewayEvents.
     */
    distinct?: Prisma.PaymentGatewayEventScalarFieldEnum | Prisma.PaymentGatewayEventScalarFieldEnum[];
};
/**
 * PaymentGatewayEvent findMany
 */
export type PaymentGatewayEventFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter, which PaymentGatewayEvents to fetch.
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of PaymentGatewayEvents to fetch.
     */
    orderBy?: Prisma.PaymentGatewayEventOrderByWithRelationInput | Prisma.PaymentGatewayEventOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing PaymentGatewayEvents.
     */
    cursor?: Prisma.PaymentGatewayEventWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` PaymentGatewayEvents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` PaymentGatewayEvents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of PaymentGatewayEvents.
     */
    distinct?: Prisma.PaymentGatewayEventScalarFieldEnum | Prisma.PaymentGatewayEventScalarFieldEnum[];
};
/**
 * PaymentGatewayEvent create
 */
export type PaymentGatewayEventCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * The data needed to create a PaymentGatewayEvent.
     */
    data: Prisma.XOR<Prisma.PaymentGatewayEventCreateInput, Prisma.PaymentGatewayEventUncheckedCreateInput>;
};
/**
 * PaymentGatewayEvent createMany
 */
export type PaymentGatewayEventCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaymentGatewayEvents.
     */
    data: Prisma.PaymentGatewayEventCreateManyInput | Prisma.PaymentGatewayEventCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * PaymentGatewayEvent update
 */
export type PaymentGatewayEventUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * The data needed to update a PaymentGatewayEvent.
     */
    data: Prisma.XOR<Prisma.PaymentGatewayEventUpdateInput, Prisma.PaymentGatewayEventUncheckedUpdateInput>;
    /**
     * Choose, which PaymentGatewayEvent to update.
     */
    where: Prisma.PaymentGatewayEventWhereUniqueInput;
};
/**
 * PaymentGatewayEvent updateMany
 */
export type PaymentGatewayEventUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update PaymentGatewayEvents.
     */
    data: Prisma.XOR<Prisma.PaymentGatewayEventUpdateManyMutationInput, Prisma.PaymentGatewayEventUncheckedUpdateManyInput>;
    /**
     * Filter which PaymentGatewayEvents to update
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * Limit how many PaymentGatewayEvents to update.
     */
    limit?: number;
};
/**
 * PaymentGatewayEvent upsert
 */
export type PaymentGatewayEventUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * The filter to search for the PaymentGatewayEvent to update in case it exists.
     */
    where: Prisma.PaymentGatewayEventWhereUniqueInput;
    /**
     * In case the PaymentGatewayEvent found by the `where` argument doesn't exist, create a new PaymentGatewayEvent with this data.
     */
    create: Prisma.XOR<Prisma.PaymentGatewayEventCreateInput, Prisma.PaymentGatewayEventUncheckedCreateInput>;
    /**
     * In case the PaymentGatewayEvent was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.PaymentGatewayEventUpdateInput, Prisma.PaymentGatewayEventUncheckedUpdateInput>;
};
/**
 * PaymentGatewayEvent delete
 */
export type PaymentGatewayEventDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
    /**
     * Filter which PaymentGatewayEvent to delete.
     */
    where: Prisma.PaymentGatewayEventWhereUniqueInput;
};
/**
 * PaymentGatewayEvent deleteMany
 */
export type PaymentGatewayEventDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which PaymentGatewayEvents to delete
     */
    where?: Prisma.PaymentGatewayEventWhereInput;
    /**
     * Limit how many PaymentGatewayEvents to delete.
     */
    limit?: number;
};
/**
 * PaymentGatewayEvent without action
 */
export type PaymentGatewayEventDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaymentGatewayEvent
     */
    select?: Prisma.PaymentGatewayEventSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PaymentGatewayEvent
     */
    omit?: Prisma.PaymentGatewayEventOmit<ExtArgs> | null;
};
