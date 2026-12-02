import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model AttributionTouch
 *
 */
export type AttributionTouchModel = runtime.Types.Result.DefaultSelection<Prisma.$AttributionTouchPayload>;
export type AggregateAttributionTouch = {
    _count: AttributionTouchCountAggregateOutputType | null;
    _avg: AttributionTouchAvgAggregateOutputType | null;
    _sum: AttributionTouchSumAggregateOutputType | null;
    _min: AttributionTouchMinAggregateOutputType | null;
    _max: AttributionTouchMaxAggregateOutputType | null;
};
export type AttributionTouchAvgAggregateOutputType = {
    id: number | null;
};
export type AttributionTouchSumAggregateOutputType = {
    id: bigint | null;
};
export type AttributionTouchMinAggregateOutputType = {
    id: bigint | null;
    anonymousId: string | null;
    userId: string | null;
    channel: $Enums.MarketingChannel | null;
    utmSource: string | null;
    utmMedium: string | null;
    utmCampaign: string | null;
    utmContent: string | null;
    utmTerm: string | null;
    fbclid: string | null;
    gclid: string | null;
    ttclid: string | null;
    referrer: string | null;
    landingPath: string | null;
    ipHash: string | null;
    userAgent: string | null;
    occurredAt: Date | null;
};
export type AttributionTouchMaxAggregateOutputType = {
    id: bigint | null;
    anonymousId: string | null;
    userId: string | null;
    channel: $Enums.MarketingChannel | null;
    utmSource: string | null;
    utmMedium: string | null;
    utmCampaign: string | null;
    utmContent: string | null;
    utmTerm: string | null;
    fbclid: string | null;
    gclid: string | null;
    ttclid: string | null;
    referrer: string | null;
    landingPath: string | null;
    ipHash: string | null;
    userAgent: string | null;
    occurredAt: Date | null;
};
export type AttributionTouchCountAggregateOutputType = {
    id: number;
    anonymousId: number;
    userId: number;
    channel: number;
    utmSource: number;
    utmMedium: number;
    utmCampaign: number;
    utmContent: number;
    utmTerm: number;
    fbclid: number;
    gclid: number;
    ttclid: number;
    referrer: number;
    landingPath: number;
    ipHash: number;
    userAgent: number;
    occurredAt: number;
    _all: number;
};
export type AttributionTouchAvgAggregateInputType = {
    id?: true;
};
export type AttributionTouchSumAggregateInputType = {
    id?: true;
};
export type AttributionTouchMinAggregateInputType = {
    id?: true;
    anonymousId?: true;
    userId?: true;
    channel?: true;
    utmSource?: true;
    utmMedium?: true;
    utmCampaign?: true;
    utmContent?: true;
    utmTerm?: true;
    fbclid?: true;
    gclid?: true;
    ttclid?: true;
    referrer?: true;
    landingPath?: true;
    ipHash?: true;
    userAgent?: true;
    occurredAt?: true;
};
export type AttributionTouchMaxAggregateInputType = {
    id?: true;
    anonymousId?: true;
    userId?: true;
    channel?: true;
    utmSource?: true;
    utmMedium?: true;
    utmCampaign?: true;
    utmContent?: true;
    utmTerm?: true;
    fbclid?: true;
    gclid?: true;
    ttclid?: true;
    referrer?: true;
    landingPath?: true;
    ipHash?: true;
    userAgent?: true;
    occurredAt?: true;
};
export type AttributionTouchCountAggregateInputType = {
    id?: true;
    anonymousId?: true;
    userId?: true;
    channel?: true;
    utmSource?: true;
    utmMedium?: true;
    utmCampaign?: true;
    utmContent?: true;
    utmTerm?: true;
    fbclid?: true;
    gclid?: true;
    ttclid?: true;
    referrer?: true;
    landingPath?: true;
    ipHash?: true;
    userAgent?: true;
    occurredAt?: true;
    _all?: true;
};
export type AttributionTouchAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AttributionTouch to aggregate.
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AttributionTouches to fetch.
     */
    orderBy?: Prisma.AttributionTouchOrderByWithRelationInput | Prisma.AttributionTouchOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AttributionTouchWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AttributionTouches from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AttributionTouches.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AttributionTouches
    **/
    _count?: true | AttributionTouchCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AttributionTouchAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AttributionTouchSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AttributionTouchMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AttributionTouchMaxAggregateInputType;
};
export type GetAttributionTouchAggregateType<T extends AttributionTouchAggregateArgs> = {
    [P in keyof T & keyof AggregateAttributionTouch]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttributionTouch[P]> : Prisma.GetScalarType<T[P], AggregateAttributionTouch[P]>;
};
export type AttributionTouchGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttributionTouchWhereInput;
    orderBy?: Prisma.AttributionTouchOrderByWithAggregationInput | Prisma.AttributionTouchOrderByWithAggregationInput[];
    by: Prisma.AttributionTouchScalarFieldEnum[] | Prisma.AttributionTouchScalarFieldEnum;
    having?: Prisma.AttributionTouchScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttributionTouchCountAggregateInputType | true;
    _avg?: AttributionTouchAvgAggregateInputType;
    _sum?: AttributionTouchSumAggregateInputType;
    _min?: AttributionTouchMinAggregateInputType;
    _max?: AttributionTouchMaxAggregateInputType;
};
export type AttributionTouchGroupByOutputType = {
    id: bigint;
    anonymousId: string;
    userId: string | null;
    channel: $Enums.MarketingChannel;
    utmSource: string | null;
    utmMedium: string | null;
    utmCampaign: string | null;
    utmContent: string | null;
    utmTerm: string | null;
    fbclid: string | null;
    gclid: string | null;
    ttclid: string | null;
    referrer: string | null;
    landingPath: string;
    ipHash: string | null;
    userAgent: string | null;
    occurredAt: Date;
    _count: AttributionTouchCountAggregateOutputType | null;
    _avg: AttributionTouchAvgAggregateOutputType | null;
    _sum: AttributionTouchSumAggregateOutputType | null;
    _min: AttributionTouchMinAggregateOutputType | null;
    _max: AttributionTouchMaxAggregateOutputType | null;
};
export type GetAttributionTouchGroupByPayload<T extends AttributionTouchGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttributionTouchGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttributionTouchGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttributionTouchGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttributionTouchGroupByOutputType[P]>;
}>>;
export type AttributionTouchWhereInput = {
    AND?: Prisma.AttributionTouchWhereInput | Prisma.AttributionTouchWhereInput[];
    OR?: Prisma.AttributionTouchWhereInput[];
    NOT?: Prisma.AttributionTouchWhereInput | Prisma.AttributionTouchWhereInput[];
    id?: Prisma.BigIntFilter<"AttributionTouch"> | bigint | number;
    anonymousId?: Prisma.StringFilter<"AttributionTouch"> | string;
    userId?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    channel?: Prisma.EnumMarketingChannelFilter<"AttributionTouch"> | $Enums.MarketingChannel;
    utmSource?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmMedium?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmCampaign?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmContent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmTerm?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    fbclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    gclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    ttclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    referrer?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    landingPath?: Prisma.StringFilter<"AttributionTouch"> | string;
    ipHash?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    occurredAt?: Prisma.DateTimeFilter<"AttributionTouch"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    firstTouchOf?: Prisma.UserListRelationFilter;
    signupOf?: Prisma.UserListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
};
export type AttributionTouchOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    anonymousId?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    utmSource?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmMedium?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmCampaign?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmContent?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmTerm?: Prisma.SortOrderInput | Prisma.SortOrder;
    fbclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    gclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    ttclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    referrer?: Prisma.SortOrderInput | Prisma.SortOrder;
    landingPath?: Prisma.SortOrder;
    ipHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    firstTouchOf?: Prisma.UserOrderByRelationAggregateInput;
    signupOf?: Prisma.UserOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
    _relevance?: Prisma.AttributionTouchOrderByRelevanceInput;
};
export type AttributionTouchWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.AttributionTouchWhereInput | Prisma.AttributionTouchWhereInput[];
    OR?: Prisma.AttributionTouchWhereInput[];
    NOT?: Prisma.AttributionTouchWhereInput | Prisma.AttributionTouchWhereInput[];
    anonymousId?: Prisma.StringFilter<"AttributionTouch"> | string;
    userId?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    channel?: Prisma.EnumMarketingChannelFilter<"AttributionTouch"> | $Enums.MarketingChannel;
    utmSource?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmMedium?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmCampaign?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmContent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmTerm?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    fbclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    gclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    ttclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    referrer?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    landingPath?: Prisma.StringFilter<"AttributionTouch"> | string;
    ipHash?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    occurredAt?: Prisma.DateTimeFilter<"AttributionTouch"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    firstTouchOf?: Prisma.UserListRelationFilter;
    signupOf?: Prisma.UserListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
}, "id">;
export type AttributionTouchOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    anonymousId?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    utmSource?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmMedium?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmCampaign?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmContent?: Prisma.SortOrderInput | Prisma.SortOrder;
    utmTerm?: Prisma.SortOrderInput | Prisma.SortOrder;
    fbclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    gclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    ttclid?: Prisma.SortOrderInput | Prisma.SortOrder;
    referrer?: Prisma.SortOrderInput | Prisma.SortOrder;
    landingPath?: Prisma.SortOrder;
    ipHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
    _count?: Prisma.AttributionTouchCountOrderByAggregateInput;
    _avg?: Prisma.AttributionTouchAvgOrderByAggregateInput;
    _max?: Prisma.AttributionTouchMaxOrderByAggregateInput;
    _min?: Prisma.AttributionTouchMinOrderByAggregateInput;
    _sum?: Prisma.AttributionTouchSumOrderByAggregateInput;
};
export type AttributionTouchScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttributionTouchScalarWhereWithAggregatesInput | Prisma.AttributionTouchScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttributionTouchScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttributionTouchScalarWhereWithAggregatesInput | Prisma.AttributionTouchScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"AttributionTouch"> | bigint | number;
    anonymousId?: Prisma.StringWithAggregatesFilter<"AttributionTouch"> | string;
    userId?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    channel?: Prisma.EnumMarketingChannelWithAggregatesFilter<"AttributionTouch"> | $Enums.MarketingChannel;
    utmSource?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    utmMedium?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    utmCampaign?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    utmContent?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    utmTerm?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    fbclid?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    gclid?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    ttclid?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    referrer?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    landingPath?: Prisma.StringWithAggregatesFilter<"AttributionTouch"> | string;
    ipHash?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    userAgent?: Prisma.StringNullableWithAggregatesFilter<"AttributionTouch"> | string | null;
    occurredAt?: Prisma.DateTimeWithAggregatesFilter<"AttributionTouch"> | Date | string;
};
export type AttributionTouchCreateInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutTouchesInput;
    firstTouchOf?: Prisma.UserCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchUncheckedCreateInput = {
    id?: bigint | number;
    anonymousId: string;
    userId?: string | null;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    firstTouchOf?: Prisma.UserUncheckedCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserUncheckedCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutTouchesNestedInput;
    firstTouchOf?: Prisma.UserUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouchOf?: Prisma.UserUncheckedUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUncheckedUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchCreateManyInput = {
    id?: bigint | number;
    anonymousId: string;
    userId?: string | null;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
};
export type AttributionTouchUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttributionTouchUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttributionTouchNullableScalarRelationFilter = {
    is?: Prisma.AttributionTouchWhereInput | null;
    isNot?: Prisma.AttributionTouchWhereInput | null;
};
export type AttributionTouchListRelationFilter = {
    every?: Prisma.AttributionTouchWhereInput;
    some?: Prisma.AttributionTouchWhereInput;
    none?: Prisma.AttributionTouchWhereInput;
};
export type AttributionTouchOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttributionTouchOrderByRelevanceInput = {
    fields: Prisma.AttributionTouchOrderByRelevanceFieldEnum | Prisma.AttributionTouchOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AttributionTouchCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    anonymousId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    utmSource?: Prisma.SortOrder;
    utmMedium?: Prisma.SortOrder;
    utmCampaign?: Prisma.SortOrder;
    utmContent?: Prisma.SortOrder;
    utmTerm?: Prisma.SortOrder;
    fbclid?: Prisma.SortOrder;
    gclid?: Prisma.SortOrder;
    ttclid?: Prisma.SortOrder;
    referrer?: Prisma.SortOrder;
    landingPath?: Prisma.SortOrder;
    ipHash?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type AttributionTouchAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type AttributionTouchMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    anonymousId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    utmSource?: Prisma.SortOrder;
    utmMedium?: Prisma.SortOrder;
    utmCampaign?: Prisma.SortOrder;
    utmContent?: Prisma.SortOrder;
    utmTerm?: Prisma.SortOrder;
    fbclid?: Prisma.SortOrder;
    gclid?: Prisma.SortOrder;
    ttclid?: Prisma.SortOrder;
    referrer?: Prisma.SortOrder;
    landingPath?: Prisma.SortOrder;
    ipHash?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type AttributionTouchMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    anonymousId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    utmSource?: Prisma.SortOrder;
    utmMedium?: Prisma.SortOrder;
    utmCampaign?: Prisma.SortOrder;
    utmContent?: Prisma.SortOrder;
    utmTerm?: Prisma.SortOrder;
    fbclid?: Prisma.SortOrder;
    gclid?: Prisma.SortOrder;
    ttclid?: Prisma.SortOrder;
    referrer?: Prisma.SortOrder;
    landingPath?: Prisma.SortOrder;
    ipHash?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type AttributionTouchSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type AttributionTouchCreateNestedOneWithoutFirstTouchOfInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedCreateWithoutFirstTouchOfInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutFirstTouchOfInput;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
};
export type AttributionTouchCreateNestedOneWithoutSignupOfInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedCreateWithoutSignupOfInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutSignupOfInput;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
};
export type AttributionTouchCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput> | Prisma.AttributionTouchCreateWithoutUserInput[] | Prisma.AttributionTouchUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutUserInput | Prisma.AttributionTouchCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AttributionTouchCreateManyUserInputEnvelope;
    connect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
};
export type AttributionTouchUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput> | Prisma.AttributionTouchCreateWithoutUserInput[] | Prisma.AttributionTouchUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutUserInput | Prisma.AttributionTouchCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AttributionTouchCreateManyUserInputEnvelope;
    connect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
};
export type AttributionTouchUpdateOneWithoutFirstTouchOfNestedInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedCreateWithoutFirstTouchOfInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutFirstTouchOfInput;
    upsert?: Prisma.AttributionTouchUpsertWithoutFirstTouchOfInput;
    disconnect?: Prisma.AttributionTouchWhereInput | boolean;
    delete?: Prisma.AttributionTouchWhereInput | boolean;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttributionTouchUpdateToOneWithWhereWithoutFirstTouchOfInput, Prisma.AttributionTouchUpdateWithoutFirstTouchOfInput>, Prisma.AttributionTouchUncheckedUpdateWithoutFirstTouchOfInput>;
};
export type AttributionTouchUpdateOneWithoutSignupOfNestedInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedCreateWithoutSignupOfInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutSignupOfInput;
    upsert?: Prisma.AttributionTouchUpsertWithoutSignupOfInput;
    disconnect?: Prisma.AttributionTouchWhereInput | boolean;
    delete?: Prisma.AttributionTouchWhereInput | boolean;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttributionTouchUpdateToOneWithWhereWithoutSignupOfInput, Prisma.AttributionTouchUpdateWithoutSignupOfInput>, Prisma.AttributionTouchUncheckedUpdateWithoutSignupOfInput>;
};
export type AttributionTouchUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput> | Prisma.AttributionTouchCreateWithoutUserInput[] | Prisma.AttributionTouchUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutUserInput | Prisma.AttributionTouchCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AttributionTouchUpsertWithWhereUniqueWithoutUserInput | Prisma.AttributionTouchUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AttributionTouchCreateManyUserInputEnvelope;
    set?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    disconnect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    delete?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    connect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    update?: Prisma.AttributionTouchUpdateWithWhereUniqueWithoutUserInput | Prisma.AttributionTouchUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AttributionTouchUpdateManyWithWhereWithoutUserInput | Prisma.AttributionTouchUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AttributionTouchScalarWhereInput | Prisma.AttributionTouchScalarWhereInput[];
};
export type AttributionTouchUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput> | Prisma.AttributionTouchCreateWithoutUserInput[] | Prisma.AttributionTouchUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutUserInput | Prisma.AttributionTouchCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AttributionTouchUpsertWithWhereUniqueWithoutUserInput | Prisma.AttributionTouchUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AttributionTouchCreateManyUserInputEnvelope;
    set?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    disconnect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    delete?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    connect?: Prisma.AttributionTouchWhereUniqueInput | Prisma.AttributionTouchWhereUniqueInput[];
    update?: Prisma.AttributionTouchUpdateWithWhereUniqueWithoutUserInput | Prisma.AttributionTouchUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AttributionTouchUpdateManyWithWhereWithoutUserInput | Prisma.AttributionTouchUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AttributionTouchScalarWhereInput | Prisma.AttributionTouchScalarWhereInput[];
};
export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type EnumMarketingChannelFieldUpdateOperationsInput = {
    set?: $Enums.MarketingChannel;
};
export type AttributionTouchCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutOrdersInput, Prisma.AttributionTouchUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
};
export type AttributionTouchUpdateOneWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.AttributionTouchCreateWithoutOrdersInput, Prisma.AttributionTouchUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.AttributionTouchCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.AttributionTouchUpsertWithoutOrdersInput;
    disconnect?: Prisma.AttributionTouchWhereInput | boolean;
    delete?: Prisma.AttributionTouchWhereInput | boolean;
    connect?: Prisma.AttributionTouchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttributionTouchUpdateToOneWithWhereWithoutOrdersInput, Prisma.AttributionTouchUpdateWithoutOrdersInput>, Prisma.AttributionTouchUncheckedUpdateWithoutOrdersInput>;
};
export type AttributionTouchCreateWithoutFirstTouchOfInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutTouchesInput;
    signupOf?: Prisma.UserCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchUncheckedCreateWithoutFirstTouchOfInput = {
    id?: bigint | number;
    anonymousId: string;
    userId?: string | null;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    signupOf?: Prisma.UserUncheckedCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchCreateOrConnectWithoutFirstTouchOfInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedCreateWithoutFirstTouchOfInput>;
};
export type AttributionTouchCreateWithoutSignupOfInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutTouchesInput;
    firstTouchOf?: Prisma.UserCreateNestedManyWithoutFirstTouchInput;
    orders?: Prisma.OrderCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchUncheckedCreateWithoutSignupOfInput = {
    id?: bigint | number;
    anonymousId: string;
    userId?: string | null;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    firstTouchOf?: Prisma.UserUncheckedCreateNestedManyWithoutFirstTouchInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchCreateOrConnectWithoutSignupOfInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedCreateWithoutSignupOfInput>;
};
export type AttributionTouchCreateWithoutUserInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    firstTouchOf?: Prisma.UserCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchUncheckedCreateWithoutUserInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    firstTouchOf?: Prisma.UserUncheckedCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserUncheckedCreateNestedManyWithoutSignupTouchInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutAttributionTouchInput;
};
export type AttributionTouchCreateOrConnectWithoutUserInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput>;
};
export type AttributionTouchCreateManyUserInputEnvelope = {
    data: Prisma.AttributionTouchCreateManyUserInput | Prisma.AttributionTouchCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type AttributionTouchUpsertWithoutFirstTouchOfInput = {
    update: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedUpdateWithoutFirstTouchOfInput>;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedCreateWithoutFirstTouchOfInput>;
    where?: Prisma.AttributionTouchWhereInput;
};
export type AttributionTouchUpdateToOneWithWhereWithoutFirstTouchOfInput = {
    where?: Prisma.AttributionTouchWhereInput;
    data: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutFirstTouchOfInput, Prisma.AttributionTouchUncheckedUpdateWithoutFirstTouchOfInput>;
};
export type AttributionTouchUpdateWithoutFirstTouchOfInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutTouchesNestedInput;
    signupOf?: Prisma.UserUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateWithoutFirstTouchOfInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    signupOf?: Prisma.UserUncheckedUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUpsertWithoutSignupOfInput = {
    update: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedUpdateWithoutSignupOfInput>;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedCreateWithoutSignupOfInput>;
    where?: Prisma.AttributionTouchWhereInput;
};
export type AttributionTouchUpdateToOneWithWhereWithoutSignupOfInput = {
    where?: Prisma.AttributionTouchWhereInput;
    data: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutSignupOfInput, Prisma.AttributionTouchUncheckedUpdateWithoutSignupOfInput>;
};
export type AttributionTouchUpdateWithoutSignupOfInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutTouchesNestedInput;
    firstTouchOf?: Prisma.UserUpdateManyWithoutFirstTouchNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateWithoutSignupOfInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouchOf?: Prisma.UserUncheckedUpdateManyWithoutFirstTouchNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutUserInput, Prisma.AttributionTouchUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutUserInput, Prisma.AttributionTouchUncheckedCreateWithoutUserInput>;
};
export type AttributionTouchUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutUserInput, Prisma.AttributionTouchUncheckedUpdateWithoutUserInput>;
};
export type AttributionTouchUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.AttributionTouchScalarWhereInput;
    data: Prisma.XOR<Prisma.AttributionTouchUpdateManyMutationInput, Prisma.AttributionTouchUncheckedUpdateManyWithoutUserInput>;
};
export type AttributionTouchScalarWhereInput = {
    AND?: Prisma.AttributionTouchScalarWhereInput | Prisma.AttributionTouchScalarWhereInput[];
    OR?: Prisma.AttributionTouchScalarWhereInput[];
    NOT?: Prisma.AttributionTouchScalarWhereInput | Prisma.AttributionTouchScalarWhereInput[];
    id?: Prisma.BigIntFilter<"AttributionTouch"> | bigint | number;
    anonymousId?: Prisma.StringFilter<"AttributionTouch"> | string;
    userId?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    channel?: Prisma.EnumMarketingChannelFilter<"AttributionTouch"> | $Enums.MarketingChannel;
    utmSource?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmMedium?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmCampaign?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmContent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    utmTerm?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    fbclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    gclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    ttclid?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    referrer?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    landingPath?: Prisma.StringFilter<"AttributionTouch"> | string;
    ipHash?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"AttributionTouch"> | string | null;
    occurredAt?: Prisma.DateTimeFilter<"AttributionTouch"> | Date | string;
};
export type AttributionTouchCreateWithoutOrdersInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutTouchesInput;
    firstTouchOf?: Prisma.UserCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserCreateNestedManyWithoutSignupTouchInput;
};
export type AttributionTouchUncheckedCreateWithoutOrdersInput = {
    id?: bigint | number;
    anonymousId: string;
    userId?: string | null;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
    firstTouchOf?: Prisma.UserUncheckedCreateNestedManyWithoutFirstTouchInput;
    signupOf?: Prisma.UserUncheckedCreateNestedManyWithoutSignupTouchInput;
};
export type AttributionTouchCreateOrConnectWithoutOrdersInput = {
    where: Prisma.AttributionTouchWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutOrdersInput, Prisma.AttributionTouchUncheckedCreateWithoutOrdersInput>;
};
export type AttributionTouchUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutOrdersInput, Prisma.AttributionTouchUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.AttributionTouchCreateWithoutOrdersInput, Prisma.AttributionTouchUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.AttributionTouchWhereInput;
};
export type AttributionTouchUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.AttributionTouchWhereInput;
    data: Prisma.XOR<Prisma.AttributionTouchUpdateWithoutOrdersInput, Prisma.AttributionTouchUncheckedUpdateWithoutOrdersInput>;
};
export type AttributionTouchUpdateWithoutOrdersInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutTouchesNestedInput;
    firstTouchOf?: Prisma.UserUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUpdateManyWithoutSignupTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouchOf?: Prisma.UserUncheckedUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUncheckedUpdateManyWithoutSignupTouchNestedInput;
};
export type AttributionTouchCreateManyUserInput = {
    id?: bigint | number;
    anonymousId: string;
    channel?: $Enums.MarketingChannel;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmContent?: string | null;
    utmTerm?: string | null;
    fbclid?: string | null;
    gclid?: string | null;
    ttclid?: string | null;
    referrer?: string | null;
    landingPath: string;
    ipHash?: string | null;
    userAgent?: string | null;
    occurredAt?: Date | string;
};
export type AttributionTouchUpdateWithoutUserInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouchOf?: Prisma.UserUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateWithoutUserInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    firstTouchOf?: Prisma.UserUncheckedUpdateManyWithoutFirstTouchNestedInput;
    signupOf?: Prisma.UserUncheckedUpdateManyWithoutSignupTouchNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutAttributionTouchNestedInput;
};
export type AttributionTouchUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    anonymousId?: Prisma.StringFieldUpdateOperationsInput | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    utmSource?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmMedium?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmCampaign?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmContent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    utmTerm?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fbclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ttclid?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referrer?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    landingPath?: Prisma.StringFieldUpdateOperationsInput | string;
    ipHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type AttributionTouchCountOutputType
 */
export type AttributionTouchCountOutputType = {
    firstTouchOf: number;
    signupOf: number;
    orders: number;
};
export type AttributionTouchCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    firstTouchOf?: boolean | AttributionTouchCountOutputTypeCountFirstTouchOfArgs;
    signupOf?: boolean | AttributionTouchCountOutputTypeCountSignupOfArgs;
    orders?: boolean | AttributionTouchCountOutputTypeCountOrdersArgs;
};
/**
 * AttributionTouchCountOutputType without action
 */
export type AttributionTouchCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AttributionTouchCountOutputType
     */
    select?: Prisma.AttributionTouchCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * AttributionTouchCountOutputType without action
 */
export type AttributionTouchCountOutputTypeCountFirstTouchOfArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
/**
 * AttributionTouchCountOutputType without action
 */
export type AttributionTouchCountOutputTypeCountSignupOfArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
/**
 * AttributionTouchCountOutputType without action
 */
export type AttributionTouchCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
export type AttributionTouchSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    anonymousId?: boolean;
    userId?: boolean;
    channel?: boolean;
    utmSource?: boolean;
    utmMedium?: boolean;
    utmCampaign?: boolean;
    utmContent?: boolean;
    utmTerm?: boolean;
    fbclid?: boolean;
    gclid?: boolean;
    ttclid?: boolean;
    referrer?: boolean;
    landingPath?: boolean;
    ipHash?: boolean;
    userAgent?: boolean;
    occurredAt?: boolean;
    user?: boolean | Prisma.AttributionTouch$userArgs<ExtArgs>;
    firstTouchOf?: boolean | Prisma.AttributionTouch$firstTouchOfArgs<ExtArgs>;
    signupOf?: boolean | Prisma.AttributionTouch$signupOfArgs<ExtArgs>;
    orders?: boolean | Prisma.AttributionTouch$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.AttributionTouchCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attributionTouch"]>;
export type AttributionTouchSelectScalar = {
    id?: boolean;
    anonymousId?: boolean;
    userId?: boolean;
    channel?: boolean;
    utmSource?: boolean;
    utmMedium?: boolean;
    utmCampaign?: boolean;
    utmContent?: boolean;
    utmTerm?: boolean;
    fbclid?: boolean;
    gclid?: boolean;
    ttclid?: boolean;
    referrer?: boolean;
    landingPath?: boolean;
    ipHash?: boolean;
    userAgent?: boolean;
    occurredAt?: boolean;
};
export type AttributionTouchOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "anonymousId" | "userId" | "channel" | "utmSource" | "utmMedium" | "utmCampaign" | "utmContent" | "utmTerm" | "fbclid" | "gclid" | "ttclid" | "referrer" | "landingPath" | "ipHash" | "userAgent" | "occurredAt", ExtArgs["result"]["attributionTouch"]>;
export type AttributionTouchInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.AttributionTouch$userArgs<ExtArgs>;
    firstTouchOf?: boolean | Prisma.AttributionTouch$firstTouchOfArgs<ExtArgs>;
    signupOf?: boolean | Prisma.AttributionTouch$signupOfArgs<ExtArgs>;
    orders?: boolean | Prisma.AttributionTouch$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.AttributionTouchCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $AttributionTouchPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AttributionTouch";
    objects: {
        user: Prisma.$UserPayload<ExtArgs> | null;
        firstTouchOf: Prisma.$UserPayload<ExtArgs>[];
        signupOf: Prisma.$UserPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        /**
         * First-party cookie id of the browser.
         */
        anonymousId: string;
        userId: string | null;
        channel: $Enums.MarketingChannel;
        utmSource: string | null;
        utmMedium: string | null;
        utmCampaign: string | null;
        utmContent: string | null;
        utmTerm: string | null;
        fbclid: string | null;
        gclid: string | null;
        ttclid: string | null;
        referrer: string | null;
        landingPath: string;
        /**
         * sha256(ip + daily salt): counts unique visitors without storing raw IPs.
         */
        ipHash: string | null;
        userAgent: string | null;
        occurredAt: Date;
    }, ExtArgs["result"]["attributionTouch"]>;
    composites: {};
};
export type AttributionTouchGetPayload<S extends boolean | null | undefined | AttributionTouchDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload, S>;
export type AttributionTouchCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttributionTouchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttributionTouchCountAggregateInputType | true;
};
export interface AttributionTouchDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AttributionTouch'];
        meta: {
            name: 'AttributionTouch';
        };
    };
    /**
     * Find zero or one AttributionTouch that matches the filter.
     * @param {AttributionTouchFindUniqueArgs} args - Arguments to find a AttributionTouch
     * @example
     * // Get one AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AttributionTouchFindUniqueArgs>(args: Prisma.SelectSubset<T, AttributionTouchFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AttributionTouch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AttributionTouchFindUniqueOrThrowArgs} args - Arguments to find a AttributionTouch
     * @example
     * // Get one AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AttributionTouchFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttributionTouchFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AttributionTouch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchFindFirstArgs} args - Arguments to find a AttributionTouch
     * @example
     * // Get one AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AttributionTouchFindFirstArgs>(args?: Prisma.SelectSubset<T, AttributionTouchFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AttributionTouch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchFindFirstOrThrowArgs} args - Arguments to find a AttributionTouch
     * @example
     * // Get one AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AttributionTouchFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttributionTouchFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AttributionTouches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AttributionTouches
     * const attributionTouches = await prisma.attributionTouch.findMany()
     *
     * // Get first 10 AttributionTouches
     * const attributionTouches = await prisma.attributionTouch.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const attributionTouchWithIdOnly = await prisma.attributionTouch.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AttributionTouchFindManyArgs>(args?: Prisma.SelectSubset<T, AttributionTouchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AttributionTouch.
     * @param {AttributionTouchCreateArgs} args - Arguments to create a AttributionTouch.
     * @example
     * // Create one AttributionTouch
     * const AttributionTouch = await prisma.attributionTouch.create({
     *   data: {
     *     // ... data to create a AttributionTouch
     *   }
     * })
     *
     */
    create<T extends AttributionTouchCreateArgs>(args: Prisma.SelectSubset<T, AttributionTouchCreateArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AttributionTouches.
     * @param {AttributionTouchCreateManyArgs} args - Arguments to create many AttributionTouches.
     * @example
     * // Create many AttributionTouches
     * const attributionTouch = await prisma.attributionTouch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AttributionTouchCreateManyArgs>(args?: Prisma.SelectSubset<T, AttributionTouchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a AttributionTouch.
     * @param {AttributionTouchDeleteArgs} args - Arguments to delete one AttributionTouch.
     * @example
     * // Delete one AttributionTouch
     * const AttributionTouch = await prisma.attributionTouch.delete({
     *   where: {
     *     // ... filter to delete one AttributionTouch
     *   }
     * })
     *
     */
    delete<T extends AttributionTouchDeleteArgs>(args: Prisma.SelectSubset<T, AttributionTouchDeleteArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AttributionTouch.
     * @param {AttributionTouchUpdateArgs} args - Arguments to update one AttributionTouch.
     * @example
     * // Update one AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AttributionTouchUpdateArgs>(args: Prisma.SelectSubset<T, AttributionTouchUpdateArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AttributionTouches.
     * @param {AttributionTouchDeleteManyArgs} args - Arguments to filter AttributionTouches to delete.
     * @example
     * // Delete a few AttributionTouches
     * const { count } = await prisma.attributionTouch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AttributionTouchDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttributionTouchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AttributionTouches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AttributionTouches
     * const attributionTouch = await prisma.attributionTouch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AttributionTouchUpdateManyArgs>(args: Prisma.SelectSubset<T, AttributionTouchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one AttributionTouch.
     * @param {AttributionTouchUpsertArgs} args - Arguments to update or create a AttributionTouch.
     * @example
     * // Update or create a AttributionTouch
     * const attributionTouch = await prisma.attributionTouch.upsert({
     *   create: {
     *     // ... data to create a AttributionTouch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AttributionTouch we want to update
     *   }
     * })
     */
    upsert<T extends AttributionTouchUpsertArgs>(args: Prisma.SelectSubset<T, AttributionTouchUpsertArgs<ExtArgs>>): Prisma.Prisma__AttributionTouchClient<runtime.Types.Result.GetResult<Prisma.$AttributionTouchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AttributionTouches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchCountArgs} args - Arguments to filter AttributionTouches to count.
     * @example
     * // Count the number of AttributionTouches
     * const count = await prisma.attributionTouch.count({
     *   where: {
     *     // ... the filter for the AttributionTouches we want to count
     *   }
     * })
    **/
    count<T extends AttributionTouchCountArgs>(args?: Prisma.Subset<T, AttributionTouchCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttributionTouchCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AttributionTouch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AttributionTouchAggregateArgs>(args: Prisma.Subset<T, AttributionTouchAggregateArgs>): Prisma.PrismaPromise<GetAttributionTouchAggregateType<T>>;
    /**
     * Group by AttributionTouch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttributionTouchGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AttributionTouchGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttributionTouchGroupByArgs['orderBy'];
    } : {
        orderBy?: AttributionTouchGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttributionTouchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttributionTouchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AttributionTouch model
     */
    readonly fields: AttributionTouchFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AttributionTouch.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AttributionTouchClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.AttributionTouch$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttributionTouch$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    firstTouchOf<T extends Prisma.AttributionTouch$firstTouchOfArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttributionTouch$firstTouchOfArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    signupOf<T extends Prisma.AttributionTouch$signupOfArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttributionTouch$signupOfArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.AttributionTouch$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttributionTouch$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the AttributionTouch model
 */
export interface AttributionTouchFieldRefs {
    readonly id: Prisma.FieldRef<"AttributionTouch", 'BigInt'>;
    readonly anonymousId: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly userId: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly channel: Prisma.FieldRef<"AttributionTouch", 'MarketingChannel'>;
    readonly utmSource: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly utmMedium: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly utmCampaign: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly utmContent: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly utmTerm: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly fbclid: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly gclid: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly ttclid: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly referrer: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly landingPath: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly ipHash: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly userAgent: Prisma.FieldRef<"AttributionTouch", 'String'>;
    readonly occurredAt: Prisma.FieldRef<"AttributionTouch", 'DateTime'>;
}
/**
 * AttributionTouch findUnique
 */
export type AttributionTouchFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AttributionTouch to fetch.
     */
    where: Prisma.AttributionTouchWhereUniqueInput;
};
/**
 * AttributionTouch findUniqueOrThrow
 */
export type AttributionTouchFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AttributionTouch to fetch.
     */
    where: Prisma.AttributionTouchWhereUniqueInput;
};
/**
 * AttributionTouch findFirst
 */
export type AttributionTouchFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AttributionTouch to fetch.
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AttributionTouches to fetch.
     */
    orderBy?: Prisma.AttributionTouchOrderByWithRelationInput | Prisma.AttributionTouchOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AttributionTouches.
     */
    cursor?: Prisma.AttributionTouchWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AttributionTouches from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AttributionTouches.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AttributionTouches.
     */
    distinct?: Prisma.AttributionTouchScalarFieldEnum | Prisma.AttributionTouchScalarFieldEnum[];
};
/**
 * AttributionTouch findFirstOrThrow
 */
export type AttributionTouchFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AttributionTouch to fetch.
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AttributionTouches to fetch.
     */
    orderBy?: Prisma.AttributionTouchOrderByWithRelationInput | Prisma.AttributionTouchOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AttributionTouches.
     */
    cursor?: Prisma.AttributionTouchWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AttributionTouches from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AttributionTouches.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AttributionTouches.
     */
    distinct?: Prisma.AttributionTouchScalarFieldEnum | Prisma.AttributionTouchScalarFieldEnum[];
};
/**
 * AttributionTouch findMany
 */
export type AttributionTouchFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which AttributionTouches to fetch.
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AttributionTouches to fetch.
     */
    orderBy?: Prisma.AttributionTouchOrderByWithRelationInput | Prisma.AttributionTouchOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AttributionTouches.
     */
    cursor?: Prisma.AttributionTouchWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AttributionTouches from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AttributionTouches.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AttributionTouches.
     */
    distinct?: Prisma.AttributionTouchScalarFieldEnum | Prisma.AttributionTouchScalarFieldEnum[];
};
/**
 * AttributionTouch create
 */
export type AttributionTouchCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a AttributionTouch.
     */
    data: Prisma.XOR<Prisma.AttributionTouchCreateInput, Prisma.AttributionTouchUncheckedCreateInput>;
};
/**
 * AttributionTouch createMany
 */
export type AttributionTouchCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AttributionTouches.
     */
    data: Prisma.AttributionTouchCreateManyInput | Prisma.AttributionTouchCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AttributionTouch update
 */
export type AttributionTouchUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a AttributionTouch.
     */
    data: Prisma.XOR<Prisma.AttributionTouchUpdateInput, Prisma.AttributionTouchUncheckedUpdateInput>;
    /**
     * Choose, which AttributionTouch to update.
     */
    where: Prisma.AttributionTouchWhereUniqueInput;
};
/**
 * AttributionTouch updateMany
 */
export type AttributionTouchUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AttributionTouches.
     */
    data: Prisma.XOR<Prisma.AttributionTouchUpdateManyMutationInput, Prisma.AttributionTouchUncheckedUpdateManyInput>;
    /**
     * Filter which AttributionTouches to update
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * Limit how many AttributionTouches to update.
     */
    limit?: number;
};
/**
 * AttributionTouch upsert
 */
export type AttributionTouchUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the AttributionTouch to update in case it exists.
     */
    where: Prisma.AttributionTouchWhereUniqueInput;
    /**
     * In case the AttributionTouch found by the `where` argument doesn't exist, create a new AttributionTouch with this data.
     */
    create: Prisma.XOR<Prisma.AttributionTouchCreateInput, Prisma.AttributionTouchUncheckedCreateInput>;
    /**
     * In case the AttributionTouch was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AttributionTouchUpdateInput, Prisma.AttributionTouchUncheckedUpdateInput>;
};
/**
 * AttributionTouch delete
 */
export type AttributionTouchDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which AttributionTouch to delete.
     */
    where: Prisma.AttributionTouchWhereUniqueInput;
};
/**
 * AttributionTouch deleteMany
 */
export type AttributionTouchDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AttributionTouches to delete
     */
    where?: Prisma.AttributionTouchWhereInput;
    /**
     * Limit how many AttributionTouches to delete.
     */
    limit?: number;
};
/**
 * AttributionTouch.user
 */
export type AttributionTouch$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.UserWhereInput;
};
/**
 * AttributionTouch.firstTouchOf
 */
export type AttributionTouch$firstTouchOfArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * AttributionTouch.signupOf
 */
export type AttributionTouch$signupOfArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * AttributionTouch.orders
 */
export type AttributionTouch$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * AttributionTouch without action
 */
export type AttributionTouchDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
