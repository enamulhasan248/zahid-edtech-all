import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model NotificationSuppression
 *
 */
export type NotificationSuppressionModel = runtime.Types.Result.DefaultSelection<Prisma.$NotificationSuppressionPayload>;
export type AggregateNotificationSuppression = {
    _count: NotificationSuppressionCountAggregateOutputType | null;
    _avg: NotificationSuppressionAvgAggregateOutputType | null;
    _sum: NotificationSuppressionSumAggregateOutputType | null;
    _min: NotificationSuppressionMinAggregateOutputType | null;
    _max: NotificationSuppressionMaxAggregateOutputType | null;
};
export type NotificationSuppressionAvgAggregateOutputType = {
    id: number | null;
};
export type NotificationSuppressionSumAggregateOutputType = {
    id: bigint | null;
};
export type NotificationSuppressionMinAggregateOutputType = {
    id: bigint | null;
    channel: $Enums.MessageChannel | null;
    addressNormalized: string | null;
    reason: string | null;
    createdAt: Date | null;
};
export type NotificationSuppressionMaxAggregateOutputType = {
    id: bigint | null;
    channel: $Enums.MessageChannel | null;
    addressNormalized: string | null;
    reason: string | null;
    createdAt: Date | null;
};
export type NotificationSuppressionCountAggregateOutputType = {
    id: number;
    channel: number;
    addressNormalized: number;
    reason: number;
    createdAt: number;
    _all: number;
};
export type NotificationSuppressionAvgAggregateInputType = {
    id?: true;
};
export type NotificationSuppressionSumAggregateInputType = {
    id?: true;
};
export type NotificationSuppressionMinAggregateInputType = {
    id?: true;
    channel?: true;
    addressNormalized?: true;
    reason?: true;
    createdAt?: true;
};
export type NotificationSuppressionMaxAggregateInputType = {
    id?: true;
    channel?: true;
    addressNormalized?: true;
    reason?: true;
    createdAt?: true;
};
export type NotificationSuppressionCountAggregateInputType = {
    id?: true;
    channel?: true;
    addressNormalized?: true;
    reason?: true;
    createdAt?: true;
    _all?: true;
};
export type NotificationSuppressionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationSuppression to aggregate.
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NotificationSuppressions to fetch.
     */
    orderBy?: Prisma.NotificationSuppressionOrderByWithRelationInput | Prisma.NotificationSuppressionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.NotificationSuppressionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NotificationSuppressions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NotificationSuppressions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned NotificationSuppressions
    **/
    _count?: true | NotificationSuppressionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: NotificationSuppressionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: NotificationSuppressionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: NotificationSuppressionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: NotificationSuppressionMaxAggregateInputType;
};
export type GetNotificationSuppressionAggregateType<T extends NotificationSuppressionAggregateArgs> = {
    [P in keyof T & keyof AggregateNotificationSuppression]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNotificationSuppression[P]> : Prisma.GetScalarType<T[P], AggregateNotificationSuppression[P]>;
};
export type NotificationSuppressionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationSuppressionWhereInput;
    orderBy?: Prisma.NotificationSuppressionOrderByWithAggregationInput | Prisma.NotificationSuppressionOrderByWithAggregationInput[];
    by: Prisma.NotificationSuppressionScalarFieldEnum[] | Prisma.NotificationSuppressionScalarFieldEnum;
    having?: Prisma.NotificationSuppressionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NotificationSuppressionCountAggregateInputType | true;
    _avg?: NotificationSuppressionAvgAggregateInputType;
    _sum?: NotificationSuppressionSumAggregateInputType;
    _min?: NotificationSuppressionMinAggregateInputType;
    _max?: NotificationSuppressionMaxAggregateInputType;
};
export type NotificationSuppressionGroupByOutputType = {
    id: bigint;
    channel: $Enums.MessageChannel;
    addressNormalized: string;
    reason: string;
    createdAt: Date;
    _count: NotificationSuppressionCountAggregateOutputType | null;
    _avg: NotificationSuppressionAvgAggregateOutputType | null;
    _sum: NotificationSuppressionSumAggregateOutputType | null;
    _min: NotificationSuppressionMinAggregateOutputType | null;
    _max: NotificationSuppressionMaxAggregateOutputType | null;
};
export type GetNotificationSuppressionGroupByPayload<T extends NotificationSuppressionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NotificationSuppressionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NotificationSuppressionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NotificationSuppressionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NotificationSuppressionGroupByOutputType[P]>;
}>>;
export type NotificationSuppressionWhereInput = {
    AND?: Prisma.NotificationSuppressionWhereInput | Prisma.NotificationSuppressionWhereInput[];
    OR?: Prisma.NotificationSuppressionWhereInput[];
    NOT?: Prisma.NotificationSuppressionWhereInput | Prisma.NotificationSuppressionWhereInput[];
    id?: Prisma.BigIntFilter<"NotificationSuppression"> | bigint | number;
    channel?: Prisma.EnumMessageChannelFilter<"NotificationSuppression"> | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFilter<"NotificationSuppression"> | string;
    reason?: Prisma.StringFilter<"NotificationSuppression"> | string;
    createdAt?: Prisma.DateTimeFilter<"NotificationSuppression"> | Date | string;
};
export type NotificationSuppressionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    addressNormalized?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _relevance?: Prisma.NotificationSuppressionOrderByRelevanceInput;
};
export type NotificationSuppressionWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    channel_addressNormalized?: Prisma.NotificationSuppressionChannelAddressNormalizedCompoundUniqueInput;
    AND?: Prisma.NotificationSuppressionWhereInput | Prisma.NotificationSuppressionWhereInput[];
    OR?: Prisma.NotificationSuppressionWhereInput[];
    NOT?: Prisma.NotificationSuppressionWhereInput | Prisma.NotificationSuppressionWhereInput[];
    channel?: Prisma.EnumMessageChannelFilter<"NotificationSuppression"> | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFilter<"NotificationSuppression"> | string;
    reason?: Prisma.StringFilter<"NotificationSuppression"> | string;
    createdAt?: Prisma.DateTimeFilter<"NotificationSuppression"> | Date | string;
}, "id" | "channel_addressNormalized">;
export type NotificationSuppressionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    addressNormalized?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.NotificationSuppressionCountOrderByAggregateInput;
    _avg?: Prisma.NotificationSuppressionAvgOrderByAggregateInput;
    _max?: Prisma.NotificationSuppressionMaxOrderByAggregateInput;
    _min?: Prisma.NotificationSuppressionMinOrderByAggregateInput;
    _sum?: Prisma.NotificationSuppressionSumOrderByAggregateInput;
};
export type NotificationSuppressionScalarWhereWithAggregatesInput = {
    AND?: Prisma.NotificationSuppressionScalarWhereWithAggregatesInput | Prisma.NotificationSuppressionScalarWhereWithAggregatesInput[];
    OR?: Prisma.NotificationSuppressionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.NotificationSuppressionScalarWhereWithAggregatesInput | Prisma.NotificationSuppressionScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"NotificationSuppression"> | bigint | number;
    channel?: Prisma.EnumMessageChannelWithAggregatesFilter<"NotificationSuppression"> | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringWithAggregatesFilter<"NotificationSuppression"> | string;
    reason?: Prisma.StringWithAggregatesFilter<"NotificationSuppression"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"NotificationSuppression"> | Date | string;
};
export type NotificationSuppressionCreateInput = {
    id?: bigint | number;
    channel: $Enums.MessageChannel;
    addressNormalized: string;
    reason: string;
    createdAt?: Date | string;
};
export type NotificationSuppressionUncheckedCreateInput = {
    id?: bigint | number;
    channel: $Enums.MessageChannel;
    addressNormalized: string;
    reason: string;
    createdAt?: Date | string;
};
export type NotificationSuppressionUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    channel?: Prisma.EnumMessageChannelFieldUpdateOperationsInput | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NotificationSuppressionUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    channel?: Prisma.EnumMessageChannelFieldUpdateOperationsInput | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NotificationSuppressionCreateManyInput = {
    id?: bigint | number;
    channel: $Enums.MessageChannel;
    addressNormalized: string;
    reason: string;
    createdAt?: Date | string;
};
export type NotificationSuppressionUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    channel?: Prisma.EnumMessageChannelFieldUpdateOperationsInput | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NotificationSuppressionUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    channel?: Prisma.EnumMessageChannelFieldUpdateOperationsInput | $Enums.MessageChannel;
    addressNormalized?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type NotificationSuppressionOrderByRelevanceInput = {
    fields: Prisma.NotificationSuppressionOrderByRelevanceFieldEnum | Prisma.NotificationSuppressionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type NotificationSuppressionChannelAddressNormalizedCompoundUniqueInput = {
    channel: $Enums.MessageChannel;
    addressNormalized: string;
};
export type NotificationSuppressionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    addressNormalized?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type NotificationSuppressionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NotificationSuppressionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    addressNormalized?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type NotificationSuppressionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channel?: Prisma.SortOrder;
    addressNormalized?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type NotificationSuppressionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NotificationSuppressionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    channel?: boolean;
    addressNormalized?: boolean;
    reason?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["notificationSuppression"]>;
export type NotificationSuppressionSelectScalar = {
    id?: boolean;
    channel?: boolean;
    addressNormalized?: boolean;
    reason?: boolean;
    createdAt?: boolean;
};
export type NotificationSuppressionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "channel" | "addressNormalized" | "reason" | "createdAt", ExtArgs["result"]["notificationSuppression"]>;
export type $NotificationSuppressionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "NotificationSuppression";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        channel: $Enums.MessageChannel;
        addressNormalized: string;
        reason: string;
        createdAt: Date;
    }, ExtArgs["result"]["notificationSuppression"]>;
    composites: {};
};
export type NotificationSuppressionGetPayload<S extends boolean | null | undefined | NotificationSuppressionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload, S>;
export type NotificationSuppressionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<NotificationSuppressionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NotificationSuppressionCountAggregateInputType | true;
};
export interface NotificationSuppressionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['NotificationSuppression'];
        meta: {
            name: 'NotificationSuppression';
        };
    };
    /**
     * Find zero or one NotificationSuppression that matches the filter.
     * @param {NotificationSuppressionFindUniqueArgs} args - Arguments to find a NotificationSuppression
     * @example
     * // Get one NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationSuppressionFindUniqueArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one NotificationSuppression that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotificationSuppressionFindUniqueOrThrowArgs} args - Arguments to find a NotificationSuppression
     * @example
     * // Get one NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationSuppressionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first NotificationSuppression that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionFindFirstArgs} args - Arguments to find a NotificationSuppression
     * @example
     * // Get one NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationSuppressionFindFirstArgs>(args?: Prisma.SelectSubset<T, NotificationSuppressionFindFirstArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first NotificationSuppression that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionFindFirstOrThrowArgs} args - Arguments to find a NotificationSuppression
     * @example
     * // Get one NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationSuppressionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, NotificationSuppressionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more NotificationSuppressions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NotificationSuppressions
     * const notificationSuppressions = await prisma.notificationSuppression.findMany()
     *
     * // Get first 10 NotificationSuppressions
     * const notificationSuppressions = await prisma.notificationSuppression.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const notificationSuppressionWithIdOnly = await prisma.notificationSuppression.findMany({ select: { id: true } })
     *
     */
    findMany<T extends NotificationSuppressionFindManyArgs>(args?: Prisma.SelectSubset<T, NotificationSuppressionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a NotificationSuppression.
     * @param {NotificationSuppressionCreateArgs} args - Arguments to create a NotificationSuppression.
     * @example
     * // Create one NotificationSuppression
     * const NotificationSuppression = await prisma.notificationSuppression.create({
     *   data: {
     *     // ... data to create a NotificationSuppression
     *   }
     * })
     *
     */
    create<T extends NotificationSuppressionCreateArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionCreateArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many NotificationSuppressions.
     * @param {NotificationSuppressionCreateManyArgs} args - Arguments to create many NotificationSuppressions.
     * @example
     * // Create many NotificationSuppressions
     * const notificationSuppression = await prisma.notificationSuppression.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends NotificationSuppressionCreateManyArgs>(args?: Prisma.SelectSubset<T, NotificationSuppressionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a NotificationSuppression.
     * @param {NotificationSuppressionDeleteArgs} args - Arguments to delete one NotificationSuppression.
     * @example
     * // Delete one NotificationSuppression
     * const NotificationSuppression = await prisma.notificationSuppression.delete({
     *   where: {
     *     // ... filter to delete one NotificationSuppression
     *   }
     * })
     *
     */
    delete<T extends NotificationSuppressionDeleteArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionDeleteArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one NotificationSuppression.
     * @param {NotificationSuppressionUpdateArgs} args - Arguments to update one NotificationSuppression.
     * @example
     * // Update one NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends NotificationSuppressionUpdateArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionUpdateArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more NotificationSuppressions.
     * @param {NotificationSuppressionDeleteManyArgs} args - Arguments to filter NotificationSuppressions to delete.
     * @example
     * // Delete a few NotificationSuppressions
     * const { count } = await prisma.notificationSuppression.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends NotificationSuppressionDeleteManyArgs>(args?: Prisma.SelectSubset<T, NotificationSuppressionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more NotificationSuppressions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NotificationSuppressions
     * const notificationSuppression = await prisma.notificationSuppression.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends NotificationSuppressionUpdateManyArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one NotificationSuppression.
     * @param {NotificationSuppressionUpsertArgs} args - Arguments to update or create a NotificationSuppression.
     * @example
     * // Update or create a NotificationSuppression
     * const notificationSuppression = await prisma.notificationSuppression.upsert({
     *   create: {
     *     // ... data to create a NotificationSuppression
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NotificationSuppression we want to update
     *   }
     * })
     */
    upsert<T extends NotificationSuppressionUpsertArgs>(args: Prisma.SelectSubset<T, NotificationSuppressionUpsertArgs<ExtArgs>>): Prisma.Prisma__NotificationSuppressionClient<runtime.Types.Result.GetResult<Prisma.$NotificationSuppressionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of NotificationSuppressions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionCountArgs} args - Arguments to filter NotificationSuppressions to count.
     * @example
     * // Count the number of NotificationSuppressions
     * const count = await prisma.notificationSuppression.count({
     *   where: {
     *     // ... the filter for the NotificationSuppressions we want to count
     *   }
     * })
    **/
    count<T extends NotificationSuppressionCountArgs>(args?: Prisma.Subset<T, NotificationSuppressionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NotificationSuppressionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a NotificationSuppression.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NotificationSuppressionAggregateArgs>(args: Prisma.Subset<T, NotificationSuppressionAggregateArgs>): Prisma.PrismaPromise<GetNotificationSuppressionAggregateType<T>>;
    /**
     * Group by NotificationSuppression.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationSuppressionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends NotificationSuppressionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: NotificationSuppressionGroupByArgs['orderBy'];
    } : {
        orderBy?: NotificationSuppressionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, NotificationSuppressionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationSuppressionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the NotificationSuppression model
     */
    readonly fields: NotificationSuppressionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for NotificationSuppression.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__NotificationSuppressionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the NotificationSuppression model
 */
export interface NotificationSuppressionFieldRefs {
    readonly id: Prisma.FieldRef<"NotificationSuppression", 'BigInt'>;
    readonly channel: Prisma.FieldRef<"NotificationSuppression", 'MessageChannel'>;
    readonly addressNormalized: Prisma.FieldRef<"NotificationSuppression", 'String'>;
    readonly reason: Prisma.FieldRef<"NotificationSuppression", 'String'>;
    readonly createdAt: Prisma.FieldRef<"NotificationSuppression", 'DateTime'>;
}
/**
 * NotificationSuppression findUnique
 */
export type NotificationSuppressionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter, which NotificationSuppression to fetch.
     */
    where: Prisma.NotificationSuppressionWhereUniqueInput;
};
/**
 * NotificationSuppression findUniqueOrThrow
 */
export type NotificationSuppressionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter, which NotificationSuppression to fetch.
     */
    where: Prisma.NotificationSuppressionWhereUniqueInput;
};
/**
 * NotificationSuppression findFirst
 */
export type NotificationSuppressionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter, which NotificationSuppression to fetch.
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NotificationSuppressions to fetch.
     */
    orderBy?: Prisma.NotificationSuppressionOrderByWithRelationInput | Prisma.NotificationSuppressionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for NotificationSuppressions.
     */
    cursor?: Prisma.NotificationSuppressionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NotificationSuppressions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NotificationSuppressions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of NotificationSuppressions.
     */
    distinct?: Prisma.NotificationSuppressionScalarFieldEnum | Prisma.NotificationSuppressionScalarFieldEnum[];
};
/**
 * NotificationSuppression findFirstOrThrow
 */
export type NotificationSuppressionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter, which NotificationSuppression to fetch.
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NotificationSuppressions to fetch.
     */
    orderBy?: Prisma.NotificationSuppressionOrderByWithRelationInput | Prisma.NotificationSuppressionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for NotificationSuppressions.
     */
    cursor?: Prisma.NotificationSuppressionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NotificationSuppressions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NotificationSuppressions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of NotificationSuppressions.
     */
    distinct?: Prisma.NotificationSuppressionScalarFieldEnum | Prisma.NotificationSuppressionScalarFieldEnum[];
};
/**
 * NotificationSuppression findMany
 */
export type NotificationSuppressionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter, which NotificationSuppressions to fetch.
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of NotificationSuppressions to fetch.
     */
    orderBy?: Prisma.NotificationSuppressionOrderByWithRelationInput | Prisma.NotificationSuppressionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing NotificationSuppressions.
     */
    cursor?: Prisma.NotificationSuppressionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` NotificationSuppressions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` NotificationSuppressions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of NotificationSuppressions.
     */
    distinct?: Prisma.NotificationSuppressionScalarFieldEnum | Prisma.NotificationSuppressionScalarFieldEnum[];
};
/**
 * NotificationSuppression create
 */
export type NotificationSuppressionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * The data needed to create a NotificationSuppression.
     */
    data: Prisma.XOR<Prisma.NotificationSuppressionCreateInput, Prisma.NotificationSuppressionUncheckedCreateInput>;
};
/**
 * NotificationSuppression createMany
 */
export type NotificationSuppressionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many NotificationSuppressions.
     */
    data: Prisma.NotificationSuppressionCreateManyInput | Prisma.NotificationSuppressionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * NotificationSuppression update
 */
export type NotificationSuppressionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * The data needed to update a NotificationSuppression.
     */
    data: Prisma.XOR<Prisma.NotificationSuppressionUpdateInput, Prisma.NotificationSuppressionUncheckedUpdateInput>;
    /**
     * Choose, which NotificationSuppression to update.
     */
    where: Prisma.NotificationSuppressionWhereUniqueInput;
};
/**
 * NotificationSuppression updateMany
 */
export type NotificationSuppressionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update NotificationSuppressions.
     */
    data: Prisma.XOR<Prisma.NotificationSuppressionUpdateManyMutationInput, Prisma.NotificationSuppressionUncheckedUpdateManyInput>;
    /**
     * Filter which NotificationSuppressions to update
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * Limit how many NotificationSuppressions to update.
     */
    limit?: number;
};
/**
 * NotificationSuppression upsert
 */
export type NotificationSuppressionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * The filter to search for the NotificationSuppression to update in case it exists.
     */
    where: Prisma.NotificationSuppressionWhereUniqueInput;
    /**
     * In case the NotificationSuppression found by the `where` argument doesn't exist, create a new NotificationSuppression with this data.
     */
    create: Prisma.XOR<Prisma.NotificationSuppressionCreateInput, Prisma.NotificationSuppressionUncheckedCreateInput>;
    /**
     * In case the NotificationSuppression was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.NotificationSuppressionUpdateInput, Prisma.NotificationSuppressionUncheckedUpdateInput>;
};
/**
 * NotificationSuppression delete
 */
export type NotificationSuppressionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
    /**
     * Filter which NotificationSuppression to delete.
     */
    where: Prisma.NotificationSuppressionWhereUniqueInput;
};
/**
 * NotificationSuppression deleteMany
 */
export type NotificationSuppressionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationSuppressions to delete
     */
    where?: Prisma.NotificationSuppressionWhereInput;
    /**
     * Limit how many NotificationSuppressions to delete.
     */
    limit?: number;
};
/**
 * NotificationSuppression without action
 */
export type NotificationSuppressionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationSuppression
     */
    select?: Prisma.NotificationSuppressionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NotificationSuppression
     */
    omit?: Prisma.NotificationSuppressionOmit<ExtArgs> | null;
};
