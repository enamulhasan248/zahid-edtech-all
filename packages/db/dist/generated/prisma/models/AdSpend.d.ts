import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model AdSpend
 * Analytics #5: daily ad spend typed in by the admin. campaign '' = whole
 * channel (NOT NULL so the unique key works).
 */
export type AdSpendModel = runtime.Types.Result.DefaultSelection<Prisma.$AdSpendPayload>;
export type AggregateAdSpend = {
    _count: AdSpendCountAggregateOutputType | null;
    _avg: AdSpendAvgAggregateOutputType | null;
    _sum: AdSpendSumAggregateOutputType | null;
    _min: AdSpendMinAggregateOutputType | null;
    _max: AdSpendMaxAggregateOutputType | null;
};
export type AdSpendAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type AdSpendSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type AdSpendMinAggregateOutputType = {
    id: string | null;
    spendDate: Date | null;
    channel: $Enums.MarketingChannel | null;
    campaign: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    note: string | null;
    enteredById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdSpendMaxAggregateOutputType = {
    id: string | null;
    spendDate: Date | null;
    channel: $Enums.MarketingChannel | null;
    campaign: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    note: string | null;
    enteredById: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdSpendCountAggregateOutputType = {
    id: number;
    spendDate: number;
    channel: number;
    campaign: number;
    amount: number;
    currency: number;
    note: number;
    enteredById: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AdSpendAvgAggregateInputType = {
    amount?: true;
};
export type AdSpendSumAggregateInputType = {
    amount?: true;
};
export type AdSpendMinAggregateInputType = {
    id?: true;
    spendDate?: true;
    channel?: true;
    campaign?: true;
    amount?: true;
    currency?: true;
    note?: true;
    enteredById?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdSpendMaxAggregateInputType = {
    id?: true;
    spendDate?: true;
    channel?: true;
    campaign?: true;
    amount?: true;
    currency?: true;
    note?: true;
    enteredById?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdSpendCountAggregateInputType = {
    id?: true;
    spendDate?: true;
    channel?: true;
    campaign?: true;
    amount?: true;
    currency?: true;
    note?: true;
    enteredById?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AdSpendAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AdSpend to aggregate.
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AdSpends to fetch.
     */
    orderBy?: Prisma.AdSpendOrderByWithRelationInput | Prisma.AdSpendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AdSpendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AdSpends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AdSpends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AdSpends
    **/
    _count?: true | AdSpendCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AdSpendAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AdSpendSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AdSpendMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AdSpendMaxAggregateInputType;
};
export type GetAdSpendAggregateType<T extends AdSpendAggregateArgs> = {
    [P in keyof T & keyof AggregateAdSpend]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdSpend[P]> : Prisma.GetScalarType<T[P], AggregateAdSpend[P]>;
};
export type AdSpendGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdSpendWhereInput;
    orderBy?: Prisma.AdSpendOrderByWithAggregationInput | Prisma.AdSpendOrderByWithAggregationInput[];
    by: Prisma.AdSpendScalarFieldEnum[] | Prisma.AdSpendScalarFieldEnum;
    having?: Prisma.AdSpendScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdSpendCountAggregateInputType | true;
    _avg?: AdSpendAvgAggregateInputType;
    _sum?: AdSpendSumAggregateInputType;
    _min?: AdSpendMinAggregateInputType;
    _max?: AdSpendMaxAggregateInputType;
};
export type AdSpendGroupByOutputType = {
    id: string;
    spendDate: Date;
    channel: $Enums.MarketingChannel;
    campaign: string;
    amount: runtime.Decimal;
    currency: string;
    note: string | null;
    enteredById: string;
    createdAt: Date;
    updatedAt: Date;
    _count: AdSpendCountAggregateOutputType | null;
    _avg: AdSpendAvgAggregateOutputType | null;
    _sum: AdSpendSumAggregateOutputType | null;
    _min: AdSpendMinAggregateOutputType | null;
    _max: AdSpendMaxAggregateOutputType | null;
};
export type GetAdSpendGroupByPayload<T extends AdSpendGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdSpendGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdSpendGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdSpendGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdSpendGroupByOutputType[P]>;
}>>;
export type AdSpendWhereInput = {
    AND?: Prisma.AdSpendWhereInput | Prisma.AdSpendWhereInput[];
    OR?: Prisma.AdSpendWhereInput[];
    NOT?: Prisma.AdSpendWhereInput | Prisma.AdSpendWhereInput[];
    id?: Prisma.StringFilter<"AdSpend"> | string;
    spendDate?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
    channel?: Prisma.EnumMarketingChannelFilter<"AdSpend"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringFilter<"AdSpend"> | string;
    amount?: Prisma.DecimalFilter<"AdSpend"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"AdSpend"> | string;
    note?: Prisma.StringNullableFilter<"AdSpend"> | string | null;
    enteredById?: Prisma.StringFilter<"AdSpend"> | string;
    createdAt?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
};
export type AdSpendOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    spendDate?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    enteredById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _relevance?: Prisma.AdSpendOrderByRelevanceInput;
};
export type AdSpendWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    spendDate_channel_campaign?: Prisma.AdSpendSpendDateChannelCampaignCompoundUniqueInput;
    AND?: Prisma.AdSpendWhereInput | Prisma.AdSpendWhereInput[];
    OR?: Prisma.AdSpendWhereInput[];
    NOT?: Prisma.AdSpendWhereInput | Prisma.AdSpendWhereInput[];
    spendDate?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
    channel?: Prisma.EnumMarketingChannelFilter<"AdSpend"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringFilter<"AdSpend"> | string;
    amount?: Prisma.DecimalFilter<"AdSpend"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"AdSpend"> | string;
    note?: Prisma.StringNullableFilter<"AdSpend"> | string | null;
    enteredById?: Prisma.StringFilter<"AdSpend"> | string;
    createdAt?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AdSpend"> | Date | string;
}, "id" | "spendDate_channel_campaign">;
export type AdSpendOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    spendDate?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    enteredById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AdSpendCountOrderByAggregateInput;
    _avg?: Prisma.AdSpendAvgOrderByAggregateInput;
    _max?: Prisma.AdSpendMaxOrderByAggregateInput;
    _min?: Prisma.AdSpendMinOrderByAggregateInput;
    _sum?: Prisma.AdSpendSumOrderByAggregateInput;
};
export type AdSpendScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdSpendScalarWhereWithAggregatesInput | Prisma.AdSpendScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdSpendScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdSpendScalarWhereWithAggregatesInput | Prisma.AdSpendScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AdSpend"> | string;
    spendDate?: Prisma.DateTimeWithAggregatesFilter<"AdSpend"> | Date | string;
    channel?: Prisma.EnumMarketingChannelWithAggregatesFilter<"AdSpend"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringWithAggregatesFilter<"AdSpend"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"AdSpend"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringWithAggregatesFilter<"AdSpend"> | string;
    note?: Prisma.StringNullableWithAggregatesFilter<"AdSpend"> | string | null;
    enteredById?: Prisma.StringWithAggregatesFilter<"AdSpend"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AdSpend"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AdSpend"> | Date | string;
};
export type AdSpendCreateInput = {
    id?: string;
    spendDate: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    note?: string | null;
    enteredById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdSpendUncheckedCreateInput = {
    id?: string;
    spendDate: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    note?: string | null;
    enteredById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdSpendUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    spendDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    enteredById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdSpendUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    spendDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    enteredById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdSpendCreateManyInput = {
    id?: string;
    spendDate: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    note?: string | null;
    enteredById: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdSpendUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    spendDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    enteredById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdSpendUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    spendDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    enteredById?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdSpendOrderByRelevanceInput = {
    fields: Prisma.AdSpendOrderByRelevanceFieldEnum | Prisma.AdSpendOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AdSpendSpendDateChannelCampaignCompoundUniqueInput = {
    spendDate: Date | string;
    channel: $Enums.MarketingChannel;
    campaign: string;
};
export type AdSpendCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    spendDate?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    enteredById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdSpendAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type AdSpendMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    spendDate?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    enteredById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdSpendMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    spendDate?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    enteredById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdSpendSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type AdSpendSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    spendDate?: boolean;
    channel?: boolean;
    campaign?: boolean;
    amount?: boolean;
    currency?: boolean;
    note?: boolean;
    enteredById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["adSpend"]>;
export type AdSpendSelectScalar = {
    id?: boolean;
    spendDate?: boolean;
    channel?: boolean;
    campaign?: boolean;
    amount?: boolean;
    currency?: boolean;
    note?: boolean;
    enteredById?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AdSpendOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "spendDate" | "channel" | "campaign" | "amount" | "currency" | "note" | "enteredById" | "createdAt" | "updatedAt", ExtArgs["result"]["adSpend"]>;
export type $AdSpendPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AdSpend";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        spendDate: Date;
        channel: $Enums.MarketingChannel;
        campaign: string;
        amount: runtime.Decimal;
        currency: string;
        note: string | null;
        enteredById: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["adSpend"]>;
    composites: {};
};
export type AdSpendGetPayload<S extends boolean | null | undefined | AdSpendDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdSpendPayload, S>;
export type AdSpendCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdSpendFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdSpendCountAggregateInputType | true;
};
export interface AdSpendDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AdSpend'];
        meta: {
            name: 'AdSpend';
        };
    };
    /**
     * Find zero or one AdSpend that matches the filter.
     * @param {AdSpendFindUniqueArgs} args - Arguments to find a AdSpend
     * @example
     * // Get one AdSpend
     * const adSpend = await prisma.adSpend.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdSpendFindUniqueArgs>(args: Prisma.SelectSubset<T, AdSpendFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AdSpend that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdSpendFindUniqueOrThrowArgs} args - Arguments to find a AdSpend
     * @example
     * // Get one AdSpend
     * const adSpend = await prisma.adSpend.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdSpendFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdSpendFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AdSpend that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendFindFirstArgs} args - Arguments to find a AdSpend
     * @example
     * // Get one AdSpend
     * const adSpend = await prisma.adSpend.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdSpendFindFirstArgs>(args?: Prisma.SelectSubset<T, AdSpendFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AdSpend that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendFindFirstOrThrowArgs} args - Arguments to find a AdSpend
     * @example
     * // Get one AdSpend
     * const adSpend = await prisma.adSpend.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdSpendFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdSpendFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AdSpends that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AdSpends
     * const adSpends = await prisma.adSpend.findMany()
     *
     * // Get first 10 AdSpends
     * const adSpends = await prisma.adSpend.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const adSpendWithIdOnly = await prisma.adSpend.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AdSpendFindManyArgs>(args?: Prisma.SelectSubset<T, AdSpendFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AdSpend.
     * @param {AdSpendCreateArgs} args - Arguments to create a AdSpend.
     * @example
     * // Create one AdSpend
     * const AdSpend = await prisma.adSpend.create({
     *   data: {
     *     // ... data to create a AdSpend
     *   }
     * })
     *
     */
    create<T extends AdSpendCreateArgs>(args: Prisma.SelectSubset<T, AdSpendCreateArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AdSpends.
     * @param {AdSpendCreateManyArgs} args - Arguments to create many AdSpends.
     * @example
     * // Create many AdSpends
     * const adSpend = await prisma.adSpend.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AdSpendCreateManyArgs>(args?: Prisma.SelectSubset<T, AdSpendCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a AdSpend.
     * @param {AdSpendDeleteArgs} args - Arguments to delete one AdSpend.
     * @example
     * // Delete one AdSpend
     * const AdSpend = await prisma.adSpend.delete({
     *   where: {
     *     // ... filter to delete one AdSpend
     *   }
     * })
     *
     */
    delete<T extends AdSpendDeleteArgs>(args: Prisma.SelectSubset<T, AdSpendDeleteArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AdSpend.
     * @param {AdSpendUpdateArgs} args - Arguments to update one AdSpend.
     * @example
     * // Update one AdSpend
     * const adSpend = await prisma.adSpend.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AdSpendUpdateArgs>(args: Prisma.SelectSubset<T, AdSpendUpdateArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AdSpends.
     * @param {AdSpendDeleteManyArgs} args - Arguments to filter AdSpends to delete.
     * @example
     * // Delete a few AdSpends
     * const { count } = await prisma.adSpend.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AdSpendDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdSpendDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AdSpends.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AdSpends
     * const adSpend = await prisma.adSpend.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AdSpendUpdateManyArgs>(args: Prisma.SelectSubset<T, AdSpendUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one AdSpend.
     * @param {AdSpendUpsertArgs} args - Arguments to update or create a AdSpend.
     * @example
     * // Update or create a AdSpend
     * const adSpend = await prisma.adSpend.upsert({
     *   create: {
     *     // ... data to create a AdSpend
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AdSpend we want to update
     *   }
     * })
     */
    upsert<T extends AdSpendUpsertArgs>(args: Prisma.SelectSubset<T, AdSpendUpsertArgs<ExtArgs>>): Prisma.Prisma__AdSpendClient<runtime.Types.Result.GetResult<Prisma.$AdSpendPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AdSpends.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendCountArgs} args - Arguments to filter AdSpends to count.
     * @example
     * // Count the number of AdSpends
     * const count = await prisma.adSpend.count({
     *   where: {
     *     // ... the filter for the AdSpends we want to count
     *   }
     * })
    **/
    count<T extends AdSpendCountArgs>(args?: Prisma.Subset<T, AdSpendCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdSpendCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AdSpend.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdSpendAggregateArgs>(args: Prisma.Subset<T, AdSpendAggregateArgs>): Prisma.PrismaPromise<GetAdSpendAggregateType<T>>;
    /**
     * Group by AdSpend.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdSpendGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AdSpendGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdSpendGroupByArgs['orderBy'];
    } : {
        orderBy?: AdSpendGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdSpendGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdSpendGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AdSpend model
     */
    readonly fields: AdSpendFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AdSpend.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AdSpendClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the AdSpend model
 */
export interface AdSpendFieldRefs {
    readonly id: Prisma.FieldRef<"AdSpend", 'String'>;
    readonly spendDate: Prisma.FieldRef<"AdSpend", 'DateTime'>;
    readonly channel: Prisma.FieldRef<"AdSpend", 'MarketingChannel'>;
    readonly campaign: Prisma.FieldRef<"AdSpend", 'String'>;
    readonly amount: Prisma.FieldRef<"AdSpend", 'Decimal'>;
    readonly currency: Prisma.FieldRef<"AdSpend", 'String'>;
    readonly note: Prisma.FieldRef<"AdSpend", 'String'>;
    readonly enteredById: Prisma.FieldRef<"AdSpend", 'String'>;
    readonly createdAt: Prisma.FieldRef<"AdSpend", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AdSpend", 'DateTime'>;
}
/**
 * AdSpend findUnique
 */
export type AdSpendFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter, which AdSpend to fetch.
     */
    where: Prisma.AdSpendWhereUniqueInput;
};
/**
 * AdSpend findUniqueOrThrow
 */
export type AdSpendFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter, which AdSpend to fetch.
     */
    where: Prisma.AdSpendWhereUniqueInput;
};
/**
 * AdSpend findFirst
 */
export type AdSpendFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter, which AdSpend to fetch.
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AdSpends to fetch.
     */
    orderBy?: Prisma.AdSpendOrderByWithRelationInput | Prisma.AdSpendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AdSpends.
     */
    cursor?: Prisma.AdSpendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AdSpends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AdSpends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AdSpends.
     */
    distinct?: Prisma.AdSpendScalarFieldEnum | Prisma.AdSpendScalarFieldEnum[];
};
/**
 * AdSpend findFirstOrThrow
 */
export type AdSpendFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter, which AdSpend to fetch.
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AdSpends to fetch.
     */
    orderBy?: Prisma.AdSpendOrderByWithRelationInput | Prisma.AdSpendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AdSpends.
     */
    cursor?: Prisma.AdSpendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AdSpends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AdSpends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AdSpends.
     */
    distinct?: Prisma.AdSpendScalarFieldEnum | Prisma.AdSpendScalarFieldEnum[];
};
/**
 * AdSpend findMany
 */
export type AdSpendFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter, which AdSpends to fetch.
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AdSpends to fetch.
     */
    orderBy?: Prisma.AdSpendOrderByWithRelationInput | Prisma.AdSpendOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AdSpends.
     */
    cursor?: Prisma.AdSpendWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AdSpends from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AdSpends.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AdSpends.
     */
    distinct?: Prisma.AdSpendScalarFieldEnum | Prisma.AdSpendScalarFieldEnum[];
};
/**
 * AdSpend create
 */
export type AdSpendCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * The data needed to create a AdSpend.
     */
    data: Prisma.XOR<Prisma.AdSpendCreateInput, Prisma.AdSpendUncheckedCreateInput>;
};
/**
 * AdSpend createMany
 */
export type AdSpendCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AdSpends.
     */
    data: Prisma.AdSpendCreateManyInput | Prisma.AdSpendCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AdSpend update
 */
export type AdSpendUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * The data needed to update a AdSpend.
     */
    data: Prisma.XOR<Prisma.AdSpendUpdateInput, Prisma.AdSpendUncheckedUpdateInput>;
    /**
     * Choose, which AdSpend to update.
     */
    where: Prisma.AdSpendWhereUniqueInput;
};
/**
 * AdSpend updateMany
 */
export type AdSpendUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AdSpends.
     */
    data: Prisma.XOR<Prisma.AdSpendUpdateManyMutationInput, Prisma.AdSpendUncheckedUpdateManyInput>;
    /**
     * Filter which AdSpends to update
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * Limit how many AdSpends to update.
     */
    limit?: number;
};
/**
 * AdSpend upsert
 */
export type AdSpendUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * The filter to search for the AdSpend to update in case it exists.
     */
    where: Prisma.AdSpendWhereUniqueInput;
    /**
     * In case the AdSpend found by the `where` argument doesn't exist, create a new AdSpend with this data.
     */
    create: Prisma.XOR<Prisma.AdSpendCreateInput, Prisma.AdSpendUncheckedCreateInput>;
    /**
     * In case the AdSpend was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AdSpendUpdateInput, Prisma.AdSpendUncheckedUpdateInput>;
};
/**
 * AdSpend delete
 */
export type AdSpendDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
    /**
     * Filter which AdSpend to delete.
     */
    where: Prisma.AdSpendWhereUniqueInput;
};
/**
 * AdSpend deleteMany
 */
export type AdSpendDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AdSpends to delete
     */
    where?: Prisma.AdSpendWhereInput;
    /**
     * Limit how many AdSpends to delete.
     */
    limit?: number;
};
/**
 * AdSpend without action
 */
export type AdSpendDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdSpend
     */
    select?: Prisma.AdSpendSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AdSpend
     */
    omit?: Prisma.AdSpendOmit<ExtArgs> | null;
};
