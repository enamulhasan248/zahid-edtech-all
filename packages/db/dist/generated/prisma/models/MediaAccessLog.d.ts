import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model MediaAccessLog
 * X-03: every signed URL issued or refused.
 */
export type MediaAccessLogModel = runtime.Types.Result.DefaultSelection<Prisma.$MediaAccessLogPayload>;
export type AggregateMediaAccessLog = {
    _count: MediaAccessLogCountAggregateOutputType | null;
    _avg: MediaAccessLogAvgAggregateOutputType | null;
    _sum: MediaAccessLogSumAggregateOutputType | null;
    _min: MediaAccessLogMinAggregateOutputType | null;
    _max: MediaAccessLogMaxAggregateOutputType | null;
};
export type MediaAccessLogAvgAggregateOutputType = {
    id: number | null;
};
export type MediaAccessLogSumAggregateOutputType = {
    id: bigint | null;
};
export type MediaAccessLogMinAggregateOutputType = {
    id: bigint | null;
    userId: string | null;
    mediaAssetId: string | null;
    nodeId: string | null;
    courseId: string | null;
    granted: boolean | null;
    denyReason: string | null;
    ip: string | null;
    userAgent: string | null;
    urlExpiresAt: Date | null;
    createdAt: Date | null;
};
export type MediaAccessLogMaxAggregateOutputType = {
    id: bigint | null;
    userId: string | null;
    mediaAssetId: string | null;
    nodeId: string | null;
    courseId: string | null;
    granted: boolean | null;
    denyReason: string | null;
    ip: string | null;
    userAgent: string | null;
    urlExpiresAt: Date | null;
    createdAt: Date | null;
};
export type MediaAccessLogCountAggregateOutputType = {
    id: number;
    userId: number;
    mediaAssetId: number;
    nodeId: number;
    courseId: number;
    granted: number;
    denyReason: number;
    ip: number;
    userAgent: number;
    urlExpiresAt: number;
    createdAt: number;
    _all: number;
};
export type MediaAccessLogAvgAggregateInputType = {
    id?: true;
};
export type MediaAccessLogSumAggregateInputType = {
    id?: true;
};
export type MediaAccessLogMinAggregateInputType = {
    id?: true;
    userId?: true;
    mediaAssetId?: true;
    nodeId?: true;
    courseId?: true;
    granted?: true;
    denyReason?: true;
    ip?: true;
    userAgent?: true;
    urlExpiresAt?: true;
    createdAt?: true;
};
export type MediaAccessLogMaxAggregateInputType = {
    id?: true;
    userId?: true;
    mediaAssetId?: true;
    nodeId?: true;
    courseId?: true;
    granted?: true;
    denyReason?: true;
    ip?: true;
    userAgent?: true;
    urlExpiresAt?: true;
    createdAt?: true;
};
export type MediaAccessLogCountAggregateInputType = {
    id?: true;
    userId?: true;
    mediaAssetId?: true;
    nodeId?: true;
    courseId?: true;
    granted?: true;
    denyReason?: true;
    ip?: true;
    userAgent?: true;
    urlExpiresAt?: true;
    createdAt?: true;
    _all?: true;
};
export type MediaAccessLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaAccessLog to aggregate.
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAccessLogs to fetch.
     */
    orderBy?: Prisma.MediaAccessLogOrderByWithRelationInput | Prisma.MediaAccessLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MediaAccessLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAccessLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAccessLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MediaAccessLogs
    **/
    _count?: true | MediaAccessLogCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MediaAccessLogAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MediaAccessLogSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MediaAccessLogMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MediaAccessLogMaxAggregateInputType;
};
export type GetMediaAccessLogAggregateType<T extends MediaAccessLogAggregateArgs> = {
    [P in keyof T & keyof AggregateMediaAccessLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMediaAccessLog[P]> : Prisma.GetScalarType<T[P], AggregateMediaAccessLog[P]>;
};
export type MediaAccessLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaAccessLogWhereInput;
    orderBy?: Prisma.MediaAccessLogOrderByWithAggregationInput | Prisma.MediaAccessLogOrderByWithAggregationInput[];
    by: Prisma.MediaAccessLogScalarFieldEnum[] | Prisma.MediaAccessLogScalarFieldEnum;
    having?: Prisma.MediaAccessLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MediaAccessLogCountAggregateInputType | true;
    _avg?: MediaAccessLogAvgAggregateInputType;
    _sum?: MediaAccessLogSumAggregateInputType;
    _min?: MediaAccessLogMinAggregateInputType;
    _max?: MediaAccessLogMaxAggregateInputType;
};
export type MediaAccessLogGroupByOutputType = {
    id: bigint;
    userId: string | null;
    mediaAssetId: string;
    nodeId: string | null;
    courseId: string | null;
    granted: boolean;
    denyReason: string | null;
    ip: string | null;
    userAgent: string | null;
    urlExpiresAt: Date | null;
    createdAt: Date;
    _count: MediaAccessLogCountAggregateOutputType | null;
    _avg: MediaAccessLogAvgAggregateOutputType | null;
    _sum: MediaAccessLogSumAggregateOutputType | null;
    _min: MediaAccessLogMinAggregateOutputType | null;
    _max: MediaAccessLogMaxAggregateOutputType | null;
};
export type GetMediaAccessLogGroupByPayload<T extends MediaAccessLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MediaAccessLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MediaAccessLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MediaAccessLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MediaAccessLogGroupByOutputType[P]>;
}>>;
export type MediaAccessLogWhereInput = {
    AND?: Prisma.MediaAccessLogWhereInput | Prisma.MediaAccessLogWhereInput[];
    OR?: Prisma.MediaAccessLogWhereInput[];
    NOT?: Prisma.MediaAccessLogWhereInput | Prisma.MediaAccessLogWhereInput[];
    id?: Prisma.BigIntFilter<"MediaAccessLog"> | bigint | number;
    userId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    mediaAssetId?: Prisma.StringFilter<"MediaAccessLog"> | string;
    nodeId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    courseId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    granted?: Prisma.BoolFilter<"MediaAccessLog"> | boolean;
    denyReason?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    ip?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    urlExpiresAt?: Prisma.DateTimeNullableFilter<"MediaAccessLog"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"MediaAccessLog"> | Date | string;
};
export type MediaAccessLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    granted?: Prisma.SortOrder;
    denyReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    urlExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _relevance?: Prisma.MediaAccessLogOrderByRelevanceInput;
};
export type MediaAccessLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.MediaAccessLogWhereInput | Prisma.MediaAccessLogWhereInput[];
    OR?: Prisma.MediaAccessLogWhereInput[];
    NOT?: Prisma.MediaAccessLogWhereInput | Prisma.MediaAccessLogWhereInput[];
    userId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    mediaAssetId?: Prisma.StringFilter<"MediaAccessLog"> | string;
    nodeId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    courseId?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    granted?: Prisma.BoolFilter<"MediaAccessLog"> | boolean;
    denyReason?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    ip?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    userAgent?: Prisma.StringNullableFilter<"MediaAccessLog"> | string | null;
    urlExpiresAt?: Prisma.DateTimeNullableFilter<"MediaAccessLog"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"MediaAccessLog"> | Date | string;
}, "id">;
export type MediaAccessLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    granted?: Prisma.SortOrder;
    denyReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip?: Prisma.SortOrderInput | Prisma.SortOrder;
    userAgent?: Prisma.SortOrderInput | Prisma.SortOrder;
    urlExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.MediaAccessLogCountOrderByAggregateInput;
    _avg?: Prisma.MediaAccessLogAvgOrderByAggregateInput;
    _max?: Prisma.MediaAccessLogMaxOrderByAggregateInput;
    _min?: Prisma.MediaAccessLogMinOrderByAggregateInput;
    _sum?: Prisma.MediaAccessLogSumOrderByAggregateInput;
};
export type MediaAccessLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.MediaAccessLogScalarWhereWithAggregatesInput | Prisma.MediaAccessLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.MediaAccessLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MediaAccessLogScalarWhereWithAggregatesInput | Prisma.MediaAccessLogScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"MediaAccessLog"> | bigint | number;
    userId?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    mediaAssetId?: Prisma.StringWithAggregatesFilter<"MediaAccessLog"> | string;
    nodeId?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    courseId?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    granted?: Prisma.BoolWithAggregatesFilter<"MediaAccessLog"> | boolean;
    denyReason?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    ip?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    userAgent?: Prisma.StringNullableWithAggregatesFilter<"MediaAccessLog"> | string | null;
    urlExpiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MediaAccessLog"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MediaAccessLog"> | Date | string;
};
export type MediaAccessLogCreateInput = {
    id?: bigint | number;
    userId?: string | null;
    mediaAssetId: string;
    nodeId?: string | null;
    courseId?: string | null;
    granted: boolean;
    denyReason?: string | null;
    ip?: string | null;
    userAgent?: string | null;
    urlExpiresAt?: Date | string | null;
    createdAt?: Date | string;
};
export type MediaAccessLogUncheckedCreateInput = {
    id?: bigint | number;
    userId?: string | null;
    mediaAssetId: string;
    nodeId?: string | null;
    courseId?: string | null;
    granted: boolean;
    denyReason?: string | null;
    ip?: string | null;
    userAgent?: string | null;
    urlExpiresAt?: Date | string | null;
    createdAt?: Date | string;
};
export type MediaAccessLogUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    granted?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    denyReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    urlExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAccessLogUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    granted?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    denyReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    urlExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAccessLogCreateManyInput = {
    id?: bigint | number;
    userId?: string | null;
    mediaAssetId: string;
    nodeId?: string | null;
    courseId?: string | null;
    granted: boolean;
    denyReason?: string | null;
    ip?: string | null;
    userAgent?: string | null;
    urlExpiresAt?: Date | string | null;
    createdAt?: Date | string;
};
export type MediaAccessLogUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    granted?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    denyReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    urlExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAccessLogUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    granted?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    denyReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userAgent?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    urlExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAccessLogOrderByRelevanceInput = {
    fields: Prisma.MediaAccessLogOrderByRelevanceFieldEnum | Prisma.MediaAccessLogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type MediaAccessLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    granted?: Prisma.SortOrder;
    denyReason?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    urlExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAccessLogAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MediaAccessLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    granted?: Prisma.SortOrder;
    denyReason?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    urlExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAccessLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    granted?: Prisma.SortOrder;
    denyReason?: Prisma.SortOrder;
    ip?: Prisma.SortOrder;
    userAgent?: Prisma.SortOrder;
    urlExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAccessLogSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type MediaAccessLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    mediaAssetId?: boolean;
    nodeId?: boolean;
    courseId?: boolean;
    granted?: boolean;
    denyReason?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    urlExpiresAt?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["mediaAccessLog"]>;
export type MediaAccessLogSelectScalar = {
    id?: boolean;
    userId?: boolean;
    mediaAssetId?: boolean;
    nodeId?: boolean;
    courseId?: boolean;
    granted?: boolean;
    denyReason?: boolean;
    ip?: boolean;
    userAgent?: boolean;
    urlExpiresAt?: boolean;
    createdAt?: boolean;
};
export type MediaAccessLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "mediaAssetId" | "nodeId" | "courseId" | "granted" | "denyReason" | "ip" | "userAgent" | "urlExpiresAt" | "createdAt", ExtArgs["result"]["mediaAccessLog"]>;
export type $MediaAccessLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MediaAccessLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        userId: string | null;
        mediaAssetId: string;
        nodeId: string | null;
        courseId: string | null;
        granted: boolean;
        denyReason: string | null;
        ip: string | null;
        userAgent: string | null;
        urlExpiresAt: Date | null;
        createdAt: Date;
    }, ExtArgs["result"]["mediaAccessLog"]>;
    composites: {};
};
export type MediaAccessLogGetPayload<S extends boolean | null | undefined | MediaAccessLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload, S>;
export type MediaAccessLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MediaAccessLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MediaAccessLogCountAggregateInputType | true;
};
export interface MediaAccessLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MediaAccessLog'];
        meta: {
            name: 'MediaAccessLog';
        };
    };
    /**
     * Find zero or one MediaAccessLog that matches the filter.
     * @param {MediaAccessLogFindUniqueArgs} args - Arguments to find a MediaAccessLog
     * @example
     * // Get one MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MediaAccessLogFindUniqueArgs>(args: Prisma.SelectSubset<T, MediaAccessLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MediaAccessLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MediaAccessLogFindUniqueOrThrowArgs} args - Arguments to find a MediaAccessLog
     * @example
     * // Get one MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MediaAccessLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MediaAccessLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaAccessLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogFindFirstArgs} args - Arguments to find a MediaAccessLog
     * @example
     * // Get one MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MediaAccessLogFindFirstArgs>(args?: Prisma.SelectSubset<T, MediaAccessLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaAccessLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogFindFirstOrThrowArgs} args - Arguments to find a MediaAccessLog
     * @example
     * // Get one MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MediaAccessLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MediaAccessLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MediaAccessLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MediaAccessLogs
     * const mediaAccessLogs = await prisma.mediaAccessLog.findMany()
     *
     * // Get first 10 MediaAccessLogs
     * const mediaAccessLogs = await prisma.mediaAccessLog.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const mediaAccessLogWithIdOnly = await prisma.mediaAccessLog.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MediaAccessLogFindManyArgs>(args?: Prisma.SelectSubset<T, MediaAccessLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MediaAccessLog.
     * @param {MediaAccessLogCreateArgs} args - Arguments to create a MediaAccessLog.
     * @example
     * // Create one MediaAccessLog
     * const MediaAccessLog = await prisma.mediaAccessLog.create({
     *   data: {
     *     // ... data to create a MediaAccessLog
     *   }
     * })
     *
     */
    create<T extends MediaAccessLogCreateArgs>(args: Prisma.SelectSubset<T, MediaAccessLogCreateArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MediaAccessLogs.
     * @param {MediaAccessLogCreateManyArgs} args - Arguments to create many MediaAccessLogs.
     * @example
     * // Create many MediaAccessLogs
     * const mediaAccessLog = await prisma.mediaAccessLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MediaAccessLogCreateManyArgs>(args?: Prisma.SelectSubset<T, MediaAccessLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a MediaAccessLog.
     * @param {MediaAccessLogDeleteArgs} args - Arguments to delete one MediaAccessLog.
     * @example
     * // Delete one MediaAccessLog
     * const MediaAccessLog = await prisma.mediaAccessLog.delete({
     *   where: {
     *     // ... filter to delete one MediaAccessLog
     *   }
     * })
     *
     */
    delete<T extends MediaAccessLogDeleteArgs>(args: Prisma.SelectSubset<T, MediaAccessLogDeleteArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MediaAccessLog.
     * @param {MediaAccessLogUpdateArgs} args - Arguments to update one MediaAccessLog.
     * @example
     * // Update one MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MediaAccessLogUpdateArgs>(args: Prisma.SelectSubset<T, MediaAccessLogUpdateArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MediaAccessLogs.
     * @param {MediaAccessLogDeleteManyArgs} args - Arguments to filter MediaAccessLogs to delete.
     * @example
     * // Delete a few MediaAccessLogs
     * const { count } = await prisma.mediaAccessLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MediaAccessLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, MediaAccessLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MediaAccessLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MediaAccessLogs
     * const mediaAccessLog = await prisma.mediaAccessLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MediaAccessLogUpdateManyArgs>(args: Prisma.SelectSubset<T, MediaAccessLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one MediaAccessLog.
     * @param {MediaAccessLogUpsertArgs} args - Arguments to update or create a MediaAccessLog.
     * @example
     * // Update or create a MediaAccessLog
     * const mediaAccessLog = await prisma.mediaAccessLog.upsert({
     *   create: {
     *     // ... data to create a MediaAccessLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MediaAccessLog we want to update
     *   }
     * })
     */
    upsert<T extends MediaAccessLogUpsertArgs>(args: Prisma.SelectSubset<T, MediaAccessLogUpsertArgs<ExtArgs>>): Prisma.Prisma__MediaAccessLogClient<runtime.Types.Result.GetResult<Prisma.$MediaAccessLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MediaAccessLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogCountArgs} args - Arguments to filter MediaAccessLogs to count.
     * @example
     * // Count the number of MediaAccessLogs
     * const count = await prisma.mediaAccessLog.count({
     *   where: {
     *     // ... the filter for the MediaAccessLogs we want to count
     *   }
     * })
    **/
    count<T extends MediaAccessLogCountArgs>(args?: Prisma.Subset<T, MediaAccessLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MediaAccessLogCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MediaAccessLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MediaAccessLogAggregateArgs>(args: Prisma.Subset<T, MediaAccessLogAggregateArgs>): Prisma.PrismaPromise<GetMediaAccessLogAggregateType<T>>;
    /**
     * Group by MediaAccessLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAccessLogGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MediaAccessLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MediaAccessLogGroupByArgs['orderBy'];
    } : {
        orderBy?: MediaAccessLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MediaAccessLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediaAccessLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MediaAccessLog model
     */
    readonly fields: MediaAccessLogFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MediaAccessLog.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MediaAccessLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the MediaAccessLog model
 */
export interface MediaAccessLogFieldRefs {
    readonly id: Prisma.FieldRef<"MediaAccessLog", 'BigInt'>;
    readonly userId: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly mediaAssetId: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly nodeId: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly courseId: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly granted: Prisma.FieldRef<"MediaAccessLog", 'Boolean'>;
    readonly denyReason: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly ip: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly userAgent: Prisma.FieldRef<"MediaAccessLog", 'String'>;
    readonly urlExpiresAt: Prisma.FieldRef<"MediaAccessLog", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"MediaAccessLog", 'DateTime'>;
}
/**
 * MediaAccessLog findUnique
 */
export type MediaAccessLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter, which MediaAccessLog to fetch.
     */
    where: Prisma.MediaAccessLogWhereUniqueInput;
};
/**
 * MediaAccessLog findUniqueOrThrow
 */
export type MediaAccessLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter, which MediaAccessLog to fetch.
     */
    where: Prisma.MediaAccessLogWhereUniqueInput;
};
/**
 * MediaAccessLog findFirst
 */
export type MediaAccessLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter, which MediaAccessLog to fetch.
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAccessLogs to fetch.
     */
    orderBy?: Prisma.MediaAccessLogOrderByWithRelationInput | Prisma.MediaAccessLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaAccessLogs.
     */
    cursor?: Prisma.MediaAccessLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAccessLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAccessLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAccessLogs.
     */
    distinct?: Prisma.MediaAccessLogScalarFieldEnum | Prisma.MediaAccessLogScalarFieldEnum[];
};
/**
 * MediaAccessLog findFirstOrThrow
 */
export type MediaAccessLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter, which MediaAccessLog to fetch.
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAccessLogs to fetch.
     */
    orderBy?: Prisma.MediaAccessLogOrderByWithRelationInput | Prisma.MediaAccessLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaAccessLogs.
     */
    cursor?: Prisma.MediaAccessLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAccessLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAccessLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAccessLogs.
     */
    distinct?: Prisma.MediaAccessLogScalarFieldEnum | Prisma.MediaAccessLogScalarFieldEnum[];
};
/**
 * MediaAccessLog findMany
 */
export type MediaAccessLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter, which MediaAccessLogs to fetch.
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAccessLogs to fetch.
     */
    orderBy?: Prisma.MediaAccessLogOrderByWithRelationInput | Prisma.MediaAccessLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MediaAccessLogs.
     */
    cursor?: Prisma.MediaAccessLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAccessLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAccessLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAccessLogs.
     */
    distinct?: Prisma.MediaAccessLogScalarFieldEnum | Prisma.MediaAccessLogScalarFieldEnum[];
};
/**
 * MediaAccessLog create
 */
export type MediaAccessLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * The data needed to create a MediaAccessLog.
     */
    data: Prisma.XOR<Prisma.MediaAccessLogCreateInput, Prisma.MediaAccessLogUncheckedCreateInput>;
};
/**
 * MediaAccessLog createMany
 */
export type MediaAccessLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MediaAccessLogs.
     */
    data: Prisma.MediaAccessLogCreateManyInput | Prisma.MediaAccessLogCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MediaAccessLog update
 */
export type MediaAccessLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * The data needed to update a MediaAccessLog.
     */
    data: Prisma.XOR<Prisma.MediaAccessLogUpdateInput, Prisma.MediaAccessLogUncheckedUpdateInput>;
    /**
     * Choose, which MediaAccessLog to update.
     */
    where: Prisma.MediaAccessLogWhereUniqueInput;
};
/**
 * MediaAccessLog updateMany
 */
export type MediaAccessLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MediaAccessLogs.
     */
    data: Prisma.XOR<Prisma.MediaAccessLogUpdateManyMutationInput, Prisma.MediaAccessLogUncheckedUpdateManyInput>;
    /**
     * Filter which MediaAccessLogs to update
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * Limit how many MediaAccessLogs to update.
     */
    limit?: number;
};
/**
 * MediaAccessLog upsert
 */
export type MediaAccessLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * The filter to search for the MediaAccessLog to update in case it exists.
     */
    where: Prisma.MediaAccessLogWhereUniqueInput;
    /**
     * In case the MediaAccessLog found by the `where` argument doesn't exist, create a new MediaAccessLog with this data.
     */
    create: Prisma.XOR<Prisma.MediaAccessLogCreateInput, Prisma.MediaAccessLogUncheckedCreateInput>;
    /**
     * In case the MediaAccessLog was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MediaAccessLogUpdateInput, Prisma.MediaAccessLogUncheckedUpdateInput>;
};
/**
 * MediaAccessLog delete
 */
export type MediaAccessLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
    /**
     * Filter which MediaAccessLog to delete.
     */
    where: Prisma.MediaAccessLogWhereUniqueInput;
};
/**
 * MediaAccessLog deleteMany
 */
export type MediaAccessLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaAccessLogs to delete
     */
    where?: Prisma.MediaAccessLogWhereInput;
    /**
     * Limit how many MediaAccessLogs to delete.
     */
    limit?: number;
};
/**
 * MediaAccessLog without action
 */
export type MediaAccessLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAccessLog
     */
    select?: Prisma.MediaAccessLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAccessLog
     */
    omit?: Prisma.MediaAccessLogOmit<ExtArgs> | null;
};
