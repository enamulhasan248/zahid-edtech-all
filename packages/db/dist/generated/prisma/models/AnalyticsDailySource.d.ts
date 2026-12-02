import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model AnalyticsDailySource
 * Daily rollup per traffic source (Dhaka calendar day). Upserted by a job.
 */
export type AnalyticsDailySourceModel = runtime.Types.Result.DefaultSelection<Prisma.$AnalyticsDailySourcePayload>;
export type AggregateAnalyticsDailySource = {
    _count: AnalyticsDailySourceCountAggregateOutputType | null;
    _avg: AnalyticsDailySourceAvgAggregateOutputType | null;
    _sum: AnalyticsDailySourceSumAggregateOutputType | null;
    _min: AnalyticsDailySourceMinAggregateOutputType | null;
    _max: AnalyticsDailySourceMaxAggregateOutputType | null;
};
export type AnalyticsDailySourceAvgAggregateOutputType = {
    visits: number | null;
    uniqueVisitors: number | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    adSpend: runtime.Decimal | null;
};
export type AnalyticsDailySourceSumAggregateOutputType = {
    visits: number | null;
    uniqueVisitors: number | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    adSpend: runtime.Decimal | null;
};
export type AnalyticsDailySourceMinAggregateOutputType = {
    day: Date | null;
    channel: $Enums.MarketingChannel | null;
    campaign: string | null;
    visits: number | null;
    uniqueVisitors: number | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    adSpend: runtime.Decimal | null;
    computedAt: Date | null;
};
export type AnalyticsDailySourceMaxAggregateOutputType = {
    day: Date | null;
    channel: $Enums.MarketingChannel | null;
    campaign: string | null;
    visits: number | null;
    uniqueVisitors: number | null;
    signups: number | null;
    checkouts: number | null;
    paidOrders: number | null;
    revenue: runtime.Decimal | null;
    refunds: runtime.Decimal | null;
    adSpend: runtime.Decimal | null;
    computedAt: Date | null;
};
export type AnalyticsDailySourceCountAggregateOutputType = {
    day: number;
    channel: number;
    campaign: number;
    visits: number;
    uniqueVisitors: number;
    signups: number;
    checkouts: number;
    paidOrders: number;
    revenue: number;
    refunds: number;
    adSpend: number;
    computedAt: number;
    _all: number;
};
export type AnalyticsDailySourceAvgAggregateInputType = {
    visits?: true;
    uniqueVisitors?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    revenue?: true;
    refunds?: true;
    adSpend?: true;
};
export type AnalyticsDailySourceSumAggregateInputType = {
    visits?: true;
    uniqueVisitors?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    revenue?: true;
    refunds?: true;
    adSpend?: true;
};
export type AnalyticsDailySourceMinAggregateInputType = {
    day?: true;
    channel?: true;
    campaign?: true;
    visits?: true;
    uniqueVisitors?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    revenue?: true;
    refunds?: true;
    adSpend?: true;
    computedAt?: true;
};
export type AnalyticsDailySourceMaxAggregateInputType = {
    day?: true;
    channel?: true;
    campaign?: true;
    visits?: true;
    uniqueVisitors?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    revenue?: true;
    refunds?: true;
    adSpend?: true;
    computedAt?: true;
};
export type AnalyticsDailySourceCountAggregateInputType = {
    day?: true;
    channel?: true;
    campaign?: true;
    visits?: true;
    uniqueVisitors?: true;
    signups?: true;
    checkouts?: true;
    paidOrders?: true;
    revenue?: true;
    refunds?: true;
    adSpend?: true;
    computedAt?: true;
    _all?: true;
};
export type AnalyticsDailySourceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyticsDailySource to aggregate.
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailySources to fetch.
     */
    orderBy?: Prisma.AnalyticsDailySourceOrderByWithRelationInput | Prisma.AnalyticsDailySourceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AnalyticsDailySourceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailySources from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailySources.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AnalyticsDailySources
    **/
    _count?: true | AnalyticsDailySourceCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AnalyticsDailySourceAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AnalyticsDailySourceSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AnalyticsDailySourceMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AnalyticsDailySourceMaxAggregateInputType;
};
export type GetAnalyticsDailySourceAggregateType<T extends AnalyticsDailySourceAggregateArgs> = {
    [P in keyof T & keyof AggregateAnalyticsDailySource]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnalyticsDailySource[P]> : Prisma.GetScalarType<T[P], AggregateAnalyticsDailySource[P]>;
};
export type AnalyticsDailySourceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnalyticsDailySourceWhereInput;
    orderBy?: Prisma.AnalyticsDailySourceOrderByWithAggregationInput | Prisma.AnalyticsDailySourceOrderByWithAggregationInput[];
    by: Prisma.AnalyticsDailySourceScalarFieldEnum[] | Prisma.AnalyticsDailySourceScalarFieldEnum;
    having?: Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AnalyticsDailySourceCountAggregateInputType | true;
    _avg?: AnalyticsDailySourceAvgAggregateInputType;
    _sum?: AnalyticsDailySourceSumAggregateInputType;
    _min?: AnalyticsDailySourceMinAggregateInputType;
    _max?: AnalyticsDailySourceMaxAggregateInputType;
};
export type AnalyticsDailySourceGroupByOutputType = {
    day: Date;
    channel: $Enums.MarketingChannel;
    campaign: string;
    visits: number;
    uniqueVisitors: number;
    signups: number;
    checkouts: number;
    paidOrders: number;
    revenue: runtime.Decimal;
    refunds: runtime.Decimal;
    adSpend: runtime.Decimal;
    computedAt: Date;
    _count: AnalyticsDailySourceCountAggregateOutputType | null;
    _avg: AnalyticsDailySourceAvgAggregateOutputType | null;
    _sum: AnalyticsDailySourceSumAggregateOutputType | null;
    _min: AnalyticsDailySourceMinAggregateOutputType | null;
    _max: AnalyticsDailySourceMaxAggregateOutputType | null;
};
export type GetAnalyticsDailySourceGroupByPayload<T extends AnalyticsDailySourceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AnalyticsDailySourceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AnalyticsDailySourceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AnalyticsDailySourceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AnalyticsDailySourceGroupByOutputType[P]>;
}>>;
export type AnalyticsDailySourceWhereInput = {
    AND?: Prisma.AnalyticsDailySourceWhereInput | Prisma.AnalyticsDailySourceWhereInput[];
    OR?: Prisma.AnalyticsDailySourceWhereInput[];
    NOT?: Prisma.AnalyticsDailySourceWhereInput | Prisma.AnalyticsDailySourceWhereInput[];
    day?: Prisma.DateTimeFilter<"AnalyticsDailySource"> | Date | string;
    channel?: Prisma.EnumMarketingChannelFilter<"AnalyticsDailySource"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringFilter<"AnalyticsDailySource"> | string;
    visits?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    uniqueVisitors?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    signups?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    checkouts?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    paidOrders?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    revenue?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFilter<"AnalyticsDailySource"> | Date | string;
};
export type AnalyticsDailySourceOrderByWithRelationInput = {
    day?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
    _relevance?: Prisma.AnalyticsDailySourceOrderByRelevanceInput;
};
export type AnalyticsDailySourceWhereUniqueInput = Prisma.AtLeast<{
    day_channel_campaign?: Prisma.AnalyticsDailySourceDayChannelCampaignCompoundUniqueInput;
    AND?: Prisma.AnalyticsDailySourceWhereInput | Prisma.AnalyticsDailySourceWhereInput[];
    OR?: Prisma.AnalyticsDailySourceWhereInput[];
    NOT?: Prisma.AnalyticsDailySourceWhereInput | Prisma.AnalyticsDailySourceWhereInput[];
    day?: Prisma.DateTimeFilter<"AnalyticsDailySource"> | Date | string;
    channel?: Prisma.EnumMarketingChannelFilter<"AnalyticsDailySource"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringFilter<"AnalyticsDailySource"> | string;
    visits?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    uniqueVisitors?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    signups?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    checkouts?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    paidOrders?: Prisma.IntFilter<"AnalyticsDailySource"> | number;
    revenue?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFilter<"AnalyticsDailySource"> | Date | string;
}, "day_channel_campaign">;
export type AnalyticsDailySourceOrderByWithAggregationInput = {
    day?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
    _count?: Prisma.AnalyticsDailySourceCountOrderByAggregateInput;
    _avg?: Prisma.AnalyticsDailySourceAvgOrderByAggregateInput;
    _max?: Prisma.AnalyticsDailySourceMaxOrderByAggregateInput;
    _min?: Prisma.AnalyticsDailySourceMinOrderByAggregateInput;
    _sum?: Prisma.AnalyticsDailySourceSumOrderByAggregateInput;
};
export type AnalyticsDailySourceScalarWhereWithAggregatesInput = {
    AND?: Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput | Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput[];
    OR?: Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput | Prisma.AnalyticsDailySourceScalarWhereWithAggregatesInput[];
    day?: Prisma.DateTimeWithAggregatesFilter<"AnalyticsDailySource"> | Date | string;
    channel?: Prisma.EnumMarketingChannelWithAggregatesFilter<"AnalyticsDailySource"> | $Enums.MarketingChannel;
    campaign?: Prisma.StringWithAggregatesFilter<"AnalyticsDailySource"> | string;
    visits?: Prisma.IntWithAggregatesFilter<"AnalyticsDailySource"> | number;
    uniqueVisitors?: Prisma.IntWithAggregatesFilter<"AnalyticsDailySource"> | number;
    signups?: Prisma.IntWithAggregatesFilter<"AnalyticsDailySource"> | number;
    checkouts?: Prisma.IntWithAggregatesFilter<"AnalyticsDailySource"> | number;
    paidOrders?: Prisma.IntWithAggregatesFilter<"AnalyticsDailySource"> | number;
    revenue?: Prisma.DecimalWithAggregatesFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalWithAggregatesFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalWithAggregatesFilter<"AnalyticsDailySource"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeWithAggregatesFilter<"AnalyticsDailySource"> | Date | string;
};
export type AnalyticsDailySourceCreateInput = {
    day: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    visits?: number;
    uniqueVisitors?: number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Date | string;
};
export type AnalyticsDailySourceUncheckedCreateInput = {
    day: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    visits?: number;
    uniqueVisitors?: number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Date | string;
};
export type AnalyticsDailySourceUpdateInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    visits?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailySourceUncheckedUpdateInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    visits?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailySourceCreateManyInput = {
    day: Date | string;
    channel: $Enums.MarketingChannel;
    campaign?: string;
    visits?: number;
    uniqueVisitors?: number;
    signups?: number;
    checkouts?: number;
    paidOrders?: number;
    revenue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Date | string;
};
export type AnalyticsDailySourceUpdateManyMutationInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    visits?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailySourceUncheckedUpdateManyInput = {
    day?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.EnumMarketingChannelFieldUpdateOperationsInput | $Enums.MarketingChannel;
    campaign?: Prisma.StringFieldUpdateOperationsInput | string;
    visits?: Prisma.IntFieldUpdateOperationsInput | number;
    uniqueVisitors?: Prisma.IntFieldUpdateOperationsInput | number;
    signups?: Prisma.IntFieldUpdateOperationsInput | number;
    checkouts?: Prisma.IntFieldUpdateOperationsInput | number;
    paidOrders?: Prisma.IntFieldUpdateOperationsInput | number;
    revenue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    refunds?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    adSpend?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    computedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnalyticsDailySourceOrderByRelevanceInput = {
    fields: Prisma.AnalyticsDailySourceOrderByRelevanceFieldEnum | Prisma.AnalyticsDailySourceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AnalyticsDailySourceDayChannelCampaignCompoundUniqueInput = {
    day: Date | string;
    channel: $Enums.MarketingChannel;
    campaign: string;
};
export type AnalyticsDailySourceCountOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailySourceAvgOrderByAggregateInput = {
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
};
export type AnalyticsDailySourceMaxOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailySourceMinOrderByAggregateInput = {
    day?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    campaign?: Prisma.SortOrder;
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
    computedAt?: Prisma.SortOrder;
};
export type AnalyticsDailySourceSumOrderByAggregateInput = {
    visits?: Prisma.SortOrder;
    uniqueVisitors?: Prisma.SortOrder;
    signups?: Prisma.SortOrder;
    checkouts?: Prisma.SortOrder;
    paidOrders?: Prisma.SortOrder;
    revenue?: Prisma.SortOrder;
    refunds?: Prisma.SortOrder;
    adSpend?: Prisma.SortOrder;
};
export type AnalyticsDailySourceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    day?: boolean;
    channel?: boolean;
    campaign?: boolean;
    visits?: boolean;
    uniqueVisitors?: boolean;
    signups?: boolean;
    checkouts?: boolean;
    paidOrders?: boolean;
    revenue?: boolean;
    refunds?: boolean;
    adSpend?: boolean;
    computedAt?: boolean;
}, ExtArgs["result"]["analyticsDailySource"]>;
export type AnalyticsDailySourceSelectScalar = {
    day?: boolean;
    channel?: boolean;
    campaign?: boolean;
    visits?: boolean;
    uniqueVisitors?: boolean;
    signups?: boolean;
    checkouts?: boolean;
    paidOrders?: boolean;
    revenue?: boolean;
    refunds?: boolean;
    adSpend?: boolean;
    computedAt?: boolean;
};
export type AnalyticsDailySourceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"day" | "channel" | "campaign" | "visits" | "uniqueVisitors" | "signups" | "checkouts" | "paidOrders" | "revenue" | "refunds" | "adSpend" | "computedAt", ExtArgs["result"]["analyticsDailySource"]>;
export type $AnalyticsDailySourcePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AnalyticsDailySource";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        day: Date;
        channel: $Enums.MarketingChannel;
        campaign: string;
        visits: number;
        uniqueVisitors: number;
        signups: number;
        checkouts: number;
        paidOrders: number;
        revenue: runtime.Decimal;
        refunds: runtime.Decimal;
        adSpend: runtime.Decimal;
        computedAt: Date;
    }, ExtArgs["result"]["analyticsDailySource"]>;
    composites: {};
};
export type AnalyticsDailySourceGetPayload<S extends boolean | null | undefined | AnalyticsDailySourceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload, S>;
export type AnalyticsDailySourceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AnalyticsDailySourceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnalyticsDailySourceCountAggregateInputType | true;
};
export interface AnalyticsDailySourceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AnalyticsDailySource'];
        meta: {
            name: 'AnalyticsDailySource';
        };
    };
    /**
     * Find zero or one AnalyticsDailySource that matches the filter.
     * @param {AnalyticsDailySourceFindUniqueArgs} args - Arguments to find a AnalyticsDailySource
     * @example
     * // Get one AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalyticsDailySourceFindUniqueArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AnalyticsDailySource that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalyticsDailySourceFindUniqueOrThrowArgs} args - Arguments to find a AnalyticsDailySource
     * @example
     * // Get one AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalyticsDailySourceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AnalyticsDailySource that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceFindFirstArgs} args - Arguments to find a AnalyticsDailySource
     * @example
     * // Get one AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalyticsDailySourceFindFirstArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailySourceFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AnalyticsDailySource that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceFindFirstOrThrowArgs} args - Arguments to find a AnalyticsDailySource
     * @example
     * // Get one AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalyticsDailySourceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailySourceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AnalyticsDailySources that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnalyticsDailySources
     * const analyticsDailySources = await prisma.analyticsDailySource.findMany()
     *
     * // Get first 10 AnalyticsDailySources
     * const analyticsDailySources = await prisma.analyticsDailySource.findMany({ take: 10 })
     *
     * // Only select the `day`
     * const analyticsDailySourceWithDayOnly = await prisma.analyticsDailySource.findMany({ select: { day: true } })
     *
     */
    findMany<T extends AnalyticsDailySourceFindManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailySourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AnalyticsDailySource.
     * @param {AnalyticsDailySourceCreateArgs} args - Arguments to create a AnalyticsDailySource.
     * @example
     * // Create one AnalyticsDailySource
     * const AnalyticsDailySource = await prisma.analyticsDailySource.create({
     *   data: {
     *     // ... data to create a AnalyticsDailySource
     *   }
     * })
     *
     */
    create<T extends AnalyticsDailySourceCreateArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceCreateArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AnalyticsDailySources.
     * @param {AnalyticsDailySourceCreateManyArgs} args - Arguments to create many AnalyticsDailySources.
     * @example
     * // Create many AnalyticsDailySources
     * const analyticsDailySource = await prisma.analyticsDailySource.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AnalyticsDailySourceCreateManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailySourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a AnalyticsDailySource.
     * @param {AnalyticsDailySourceDeleteArgs} args - Arguments to delete one AnalyticsDailySource.
     * @example
     * // Delete one AnalyticsDailySource
     * const AnalyticsDailySource = await prisma.analyticsDailySource.delete({
     *   where: {
     *     // ... filter to delete one AnalyticsDailySource
     *   }
     * })
     *
     */
    delete<T extends AnalyticsDailySourceDeleteArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceDeleteArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AnalyticsDailySource.
     * @param {AnalyticsDailySourceUpdateArgs} args - Arguments to update one AnalyticsDailySource.
     * @example
     * // Update one AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AnalyticsDailySourceUpdateArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceUpdateArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AnalyticsDailySources.
     * @param {AnalyticsDailySourceDeleteManyArgs} args - Arguments to filter AnalyticsDailySources to delete.
     * @example
     * // Delete a few AnalyticsDailySources
     * const { count } = await prisma.analyticsDailySource.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AnalyticsDailySourceDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnalyticsDailySourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AnalyticsDailySources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnalyticsDailySources
     * const analyticsDailySource = await prisma.analyticsDailySource.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AnalyticsDailySourceUpdateManyArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one AnalyticsDailySource.
     * @param {AnalyticsDailySourceUpsertArgs} args - Arguments to update or create a AnalyticsDailySource.
     * @example
     * // Update or create a AnalyticsDailySource
     * const analyticsDailySource = await prisma.analyticsDailySource.upsert({
     *   create: {
     *     // ... data to create a AnalyticsDailySource
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnalyticsDailySource we want to update
     *   }
     * })
     */
    upsert<T extends AnalyticsDailySourceUpsertArgs>(args: Prisma.SelectSubset<T, AnalyticsDailySourceUpsertArgs<ExtArgs>>): Prisma.Prisma__AnalyticsDailySourceClient<runtime.Types.Result.GetResult<Prisma.$AnalyticsDailySourcePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AnalyticsDailySources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceCountArgs} args - Arguments to filter AnalyticsDailySources to count.
     * @example
     * // Count the number of AnalyticsDailySources
     * const count = await prisma.analyticsDailySource.count({
     *   where: {
     *     // ... the filter for the AnalyticsDailySources we want to count
     *   }
     * })
    **/
    count<T extends AnalyticsDailySourceCountArgs>(args?: Prisma.Subset<T, AnalyticsDailySourceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AnalyticsDailySourceCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AnalyticsDailySource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnalyticsDailySourceAggregateArgs>(args: Prisma.Subset<T, AnalyticsDailySourceAggregateArgs>): Prisma.PrismaPromise<GetAnalyticsDailySourceAggregateType<T>>;
    /**
     * Group by AnalyticsDailySource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalyticsDailySourceGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AnalyticsDailySourceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AnalyticsDailySourceGroupByArgs['orderBy'];
    } : {
        orderBy?: AnalyticsDailySourceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AnalyticsDailySourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalyticsDailySourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AnalyticsDailySource model
     */
    readonly fields: AnalyticsDailySourceFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AnalyticsDailySource.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AnalyticsDailySourceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the AnalyticsDailySource model
 */
export interface AnalyticsDailySourceFieldRefs {
    readonly day: Prisma.FieldRef<"AnalyticsDailySource", 'DateTime'>;
    readonly channel: Prisma.FieldRef<"AnalyticsDailySource", 'MarketingChannel'>;
    readonly campaign: Prisma.FieldRef<"AnalyticsDailySource", 'String'>;
    readonly visits: Prisma.FieldRef<"AnalyticsDailySource", 'Int'>;
    readonly uniqueVisitors: Prisma.FieldRef<"AnalyticsDailySource", 'Int'>;
    readonly signups: Prisma.FieldRef<"AnalyticsDailySource", 'Int'>;
    readonly checkouts: Prisma.FieldRef<"AnalyticsDailySource", 'Int'>;
    readonly paidOrders: Prisma.FieldRef<"AnalyticsDailySource", 'Int'>;
    readonly revenue: Prisma.FieldRef<"AnalyticsDailySource", 'Decimal'>;
    readonly refunds: Prisma.FieldRef<"AnalyticsDailySource", 'Decimal'>;
    readonly adSpend: Prisma.FieldRef<"AnalyticsDailySource", 'Decimal'>;
    readonly computedAt: Prisma.FieldRef<"AnalyticsDailySource", 'DateTime'>;
}
/**
 * AnalyticsDailySource findUnique
 */
export type AnalyticsDailySourceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter, which AnalyticsDailySource to fetch.
     */
    where: Prisma.AnalyticsDailySourceWhereUniqueInput;
};
/**
 * AnalyticsDailySource findUniqueOrThrow
 */
export type AnalyticsDailySourceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter, which AnalyticsDailySource to fetch.
     */
    where: Prisma.AnalyticsDailySourceWhereUniqueInput;
};
/**
 * AnalyticsDailySource findFirst
 */
export type AnalyticsDailySourceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter, which AnalyticsDailySource to fetch.
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailySources to fetch.
     */
    orderBy?: Prisma.AnalyticsDailySourceOrderByWithRelationInput | Prisma.AnalyticsDailySourceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AnalyticsDailySources.
     */
    cursor?: Prisma.AnalyticsDailySourceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailySources from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailySources.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailySources.
     */
    distinct?: Prisma.AnalyticsDailySourceScalarFieldEnum | Prisma.AnalyticsDailySourceScalarFieldEnum[];
};
/**
 * AnalyticsDailySource findFirstOrThrow
 */
export type AnalyticsDailySourceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter, which AnalyticsDailySource to fetch.
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailySources to fetch.
     */
    orderBy?: Prisma.AnalyticsDailySourceOrderByWithRelationInput | Prisma.AnalyticsDailySourceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AnalyticsDailySources.
     */
    cursor?: Prisma.AnalyticsDailySourceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailySources from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailySources.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailySources.
     */
    distinct?: Prisma.AnalyticsDailySourceScalarFieldEnum | Prisma.AnalyticsDailySourceScalarFieldEnum[];
};
/**
 * AnalyticsDailySource findMany
 */
export type AnalyticsDailySourceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter, which AnalyticsDailySources to fetch.
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AnalyticsDailySources to fetch.
     */
    orderBy?: Prisma.AnalyticsDailySourceOrderByWithRelationInput | Prisma.AnalyticsDailySourceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AnalyticsDailySources.
     */
    cursor?: Prisma.AnalyticsDailySourceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AnalyticsDailySources from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AnalyticsDailySources.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AnalyticsDailySources.
     */
    distinct?: Prisma.AnalyticsDailySourceScalarFieldEnum | Prisma.AnalyticsDailySourceScalarFieldEnum[];
};
/**
 * AnalyticsDailySource create
 */
export type AnalyticsDailySourceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * The data needed to create a AnalyticsDailySource.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailySourceCreateInput, Prisma.AnalyticsDailySourceUncheckedCreateInput>;
};
/**
 * AnalyticsDailySource createMany
 */
export type AnalyticsDailySourceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnalyticsDailySources.
     */
    data: Prisma.AnalyticsDailySourceCreateManyInput | Prisma.AnalyticsDailySourceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AnalyticsDailySource update
 */
export type AnalyticsDailySourceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * The data needed to update a AnalyticsDailySource.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailySourceUpdateInput, Prisma.AnalyticsDailySourceUncheckedUpdateInput>;
    /**
     * Choose, which AnalyticsDailySource to update.
     */
    where: Prisma.AnalyticsDailySourceWhereUniqueInput;
};
/**
 * AnalyticsDailySource updateMany
 */
export type AnalyticsDailySourceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AnalyticsDailySources.
     */
    data: Prisma.XOR<Prisma.AnalyticsDailySourceUpdateManyMutationInput, Prisma.AnalyticsDailySourceUncheckedUpdateManyInput>;
    /**
     * Filter which AnalyticsDailySources to update
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * Limit how many AnalyticsDailySources to update.
     */
    limit?: number;
};
/**
 * AnalyticsDailySource upsert
 */
export type AnalyticsDailySourceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * The filter to search for the AnalyticsDailySource to update in case it exists.
     */
    where: Prisma.AnalyticsDailySourceWhereUniqueInput;
    /**
     * In case the AnalyticsDailySource found by the `where` argument doesn't exist, create a new AnalyticsDailySource with this data.
     */
    create: Prisma.XOR<Prisma.AnalyticsDailySourceCreateInput, Prisma.AnalyticsDailySourceUncheckedCreateInput>;
    /**
     * In case the AnalyticsDailySource was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AnalyticsDailySourceUpdateInput, Prisma.AnalyticsDailySourceUncheckedUpdateInput>;
};
/**
 * AnalyticsDailySource delete
 */
export type AnalyticsDailySourceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
    /**
     * Filter which AnalyticsDailySource to delete.
     */
    where: Prisma.AnalyticsDailySourceWhereUniqueInput;
};
/**
 * AnalyticsDailySource deleteMany
 */
export type AnalyticsDailySourceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AnalyticsDailySources to delete
     */
    where?: Prisma.AnalyticsDailySourceWhereInput;
    /**
     * Limit how many AnalyticsDailySources to delete.
     */
    limit?: number;
};
/**
 * AnalyticsDailySource without action
 */
export type AnalyticsDailySourceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalyticsDailySource
     */
    select?: Prisma.AnalyticsDailySourceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AnalyticsDailySource
     */
    omit?: Prisma.AnalyticsDailySourceOmit<ExtArgs> | null;
};
