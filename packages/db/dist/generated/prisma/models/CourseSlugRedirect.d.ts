import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model CourseSlugRedirect
 *
 */
export type CourseSlugRedirectModel = runtime.Types.Result.DefaultSelection<Prisma.$CourseSlugRedirectPayload>;
export type AggregateCourseSlugRedirect = {
    _count: CourseSlugRedirectCountAggregateOutputType | null;
    _avg: CourseSlugRedirectAvgAggregateOutputType | null;
    _sum: CourseSlugRedirectSumAggregateOutputType | null;
    _min: CourseSlugRedirectMinAggregateOutputType | null;
    _max: CourseSlugRedirectMaxAggregateOutputType | null;
};
export type CourseSlugRedirectAvgAggregateOutputType = {
    id: number | null;
};
export type CourseSlugRedirectSumAggregateOutputType = {
    id: bigint | null;
};
export type CourseSlugRedirectMinAggregateOutputType = {
    id: bigint | null;
    oldSlug: string | null;
    courseId: string | null;
    createdAt: Date | null;
};
export type CourseSlugRedirectMaxAggregateOutputType = {
    id: bigint | null;
    oldSlug: string | null;
    courseId: string | null;
    createdAt: Date | null;
};
export type CourseSlugRedirectCountAggregateOutputType = {
    id: number;
    oldSlug: number;
    courseId: number;
    createdAt: number;
    _all: number;
};
export type CourseSlugRedirectAvgAggregateInputType = {
    id?: true;
};
export type CourseSlugRedirectSumAggregateInputType = {
    id?: true;
};
export type CourseSlugRedirectMinAggregateInputType = {
    id?: true;
    oldSlug?: true;
    courseId?: true;
    createdAt?: true;
};
export type CourseSlugRedirectMaxAggregateInputType = {
    id?: true;
    oldSlug?: true;
    courseId?: true;
    createdAt?: true;
};
export type CourseSlugRedirectCountAggregateInputType = {
    id?: true;
    oldSlug?: true;
    courseId?: true;
    createdAt?: true;
    _all?: true;
};
export type CourseSlugRedirectAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CourseSlugRedirect to aggregate.
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseSlugRedirects to fetch.
     */
    orderBy?: Prisma.CourseSlugRedirectOrderByWithRelationInput | Prisma.CourseSlugRedirectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CourseSlugRedirectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseSlugRedirects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseSlugRedirects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned CourseSlugRedirects
    **/
    _count?: true | CourseSlugRedirectCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CourseSlugRedirectAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CourseSlugRedirectSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CourseSlugRedirectMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CourseSlugRedirectMaxAggregateInputType;
};
export type GetCourseSlugRedirectAggregateType<T extends CourseSlugRedirectAggregateArgs> = {
    [P in keyof T & keyof AggregateCourseSlugRedirect]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCourseSlugRedirect[P]> : Prisma.GetScalarType<T[P], AggregateCourseSlugRedirect[P]>;
};
export type CourseSlugRedirectGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CourseSlugRedirectWhereInput;
    orderBy?: Prisma.CourseSlugRedirectOrderByWithAggregationInput | Prisma.CourseSlugRedirectOrderByWithAggregationInput[];
    by: Prisma.CourseSlugRedirectScalarFieldEnum[] | Prisma.CourseSlugRedirectScalarFieldEnum;
    having?: Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CourseSlugRedirectCountAggregateInputType | true;
    _avg?: CourseSlugRedirectAvgAggregateInputType;
    _sum?: CourseSlugRedirectSumAggregateInputType;
    _min?: CourseSlugRedirectMinAggregateInputType;
    _max?: CourseSlugRedirectMaxAggregateInputType;
};
export type CourseSlugRedirectGroupByOutputType = {
    id: bigint;
    oldSlug: string;
    courseId: string;
    createdAt: Date;
    _count: CourseSlugRedirectCountAggregateOutputType | null;
    _avg: CourseSlugRedirectAvgAggregateOutputType | null;
    _sum: CourseSlugRedirectSumAggregateOutputType | null;
    _min: CourseSlugRedirectMinAggregateOutputType | null;
    _max: CourseSlugRedirectMaxAggregateOutputType | null;
};
export type GetCourseSlugRedirectGroupByPayload<T extends CourseSlugRedirectGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CourseSlugRedirectGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CourseSlugRedirectGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CourseSlugRedirectGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CourseSlugRedirectGroupByOutputType[P]>;
}>>;
export type CourseSlugRedirectWhereInput = {
    AND?: Prisma.CourseSlugRedirectWhereInput | Prisma.CourseSlugRedirectWhereInput[];
    OR?: Prisma.CourseSlugRedirectWhereInput[];
    NOT?: Prisma.CourseSlugRedirectWhereInput | Prisma.CourseSlugRedirectWhereInput[];
    id?: Prisma.BigIntFilter<"CourseSlugRedirect"> | bigint | number;
    oldSlug?: Prisma.StringFilter<"CourseSlugRedirect"> | string;
    courseId?: Prisma.StringFilter<"CourseSlugRedirect"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseSlugRedirect"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
};
export type CourseSlugRedirectOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    oldSlug?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    course?: Prisma.CourseOrderByWithRelationInput;
    _relevance?: Prisma.CourseSlugRedirectOrderByRelevanceInput;
};
export type CourseSlugRedirectWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    oldSlug?: string;
    AND?: Prisma.CourseSlugRedirectWhereInput | Prisma.CourseSlugRedirectWhereInput[];
    OR?: Prisma.CourseSlugRedirectWhereInput[];
    NOT?: Prisma.CourseSlugRedirectWhereInput | Prisma.CourseSlugRedirectWhereInput[];
    courseId?: Prisma.StringFilter<"CourseSlugRedirect"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseSlugRedirect"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
}, "id" | "oldSlug">;
export type CourseSlugRedirectOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    oldSlug?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.CourseSlugRedirectCountOrderByAggregateInput;
    _avg?: Prisma.CourseSlugRedirectAvgOrderByAggregateInput;
    _max?: Prisma.CourseSlugRedirectMaxOrderByAggregateInput;
    _min?: Prisma.CourseSlugRedirectMinOrderByAggregateInput;
    _sum?: Prisma.CourseSlugRedirectSumOrderByAggregateInput;
};
export type CourseSlugRedirectScalarWhereWithAggregatesInput = {
    AND?: Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput | Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput[];
    OR?: Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput | Prisma.CourseSlugRedirectScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"CourseSlugRedirect"> | bigint | number;
    oldSlug?: Prisma.StringWithAggregatesFilter<"CourseSlugRedirect"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"CourseSlugRedirect"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CourseSlugRedirect"> | Date | string;
};
export type CourseSlugRedirectCreateInput = {
    id?: bigint | number;
    oldSlug: string;
    createdAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutSlugRedirectsInput;
};
export type CourseSlugRedirectUncheckedCreateInput = {
    id?: bigint | number;
    oldSlug: string;
    courseId: string;
    createdAt?: Date | string;
};
export type CourseSlugRedirectUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutSlugRedirectsNestedInput;
};
export type CourseSlugRedirectUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectCreateManyInput = {
    id?: bigint | number;
    oldSlug: string;
    courseId: string;
    createdAt?: Date | string;
};
export type CourseSlugRedirectUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectListRelationFilter = {
    every?: Prisma.CourseSlugRedirectWhereInput;
    some?: Prisma.CourseSlugRedirectWhereInput;
    none?: Prisma.CourseSlugRedirectWhereInput;
};
export type CourseSlugRedirectOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CourseSlugRedirectOrderByRelevanceInput = {
    fields: Prisma.CourseSlugRedirectOrderByRelevanceFieldEnum | Prisma.CourseSlugRedirectOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type CourseSlugRedirectCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    oldSlug?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CourseSlugRedirectAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CourseSlugRedirectMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    oldSlug?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CourseSlugRedirectMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    oldSlug?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CourseSlugRedirectSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CourseSlugRedirectCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput> | Prisma.CourseSlugRedirectCreateWithoutCourseInput[] | Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput | Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CourseSlugRedirectCreateManyCourseInputEnvelope;
    connect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
};
export type CourseSlugRedirectUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput> | Prisma.CourseSlugRedirectCreateWithoutCourseInput[] | Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput | Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.CourseSlugRedirectCreateManyCourseInputEnvelope;
    connect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
};
export type CourseSlugRedirectUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput> | Prisma.CourseSlugRedirectCreateWithoutCourseInput[] | Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput | Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CourseSlugRedirectUpsertWithWhereUniqueWithoutCourseInput | Prisma.CourseSlugRedirectUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CourseSlugRedirectCreateManyCourseInputEnvelope;
    set?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    disconnect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    delete?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    connect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    update?: Prisma.CourseSlugRedirectUpdateWithWhereUniqueWithoutCourseInput | Prisma.CourseSlugRedirectUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CourseSlugRedirectUpdateManyWithWhereWithoutCourseInput | Prisma.CourseSlugRedirectUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CourseSlugRedirectScalarWhereInput | Prisma.CourseSlugRedirectScalarWhereInput[];
};
export type CourseSlugRedirectUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput> | Prisma.CourseSlugRedirectCreateWithoutCourseInput[] | Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput | Prisma.CourseSlugRedirectCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.CourseSlugRedirectUpsertWithWhereUniqueWithoutCourseInput | Prisma.CourseSlugRedirectUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.CourseSlugRedirectCreateManyCourseInputEnvelope;
    set?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    disconnect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    delete?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    connect?: Prisma.CourseSlugRedirectWhereUniqueInput | Prisma.CourseSlugRedirectWhereUniqueInput[];
    update?: Prisma.CourseSlugRedirectUpdateWithWhereUniqueWithoutCourseInput | Prisma.CourseSlugRedirectUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.CourseSlugRedirectUpdateManyWithWhereWithoutCourseInput | Prisma.CourseSlugRedirectUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.CourseSlugRedirectScalarWhereInput | Prisma.CourseSlugRedirectScalarWhereInput[];
};
export type CourseSlugRedirectCreateWithoutCourseInput = {
    id?: bigint | number;
    oldSlug: string;
    createdAt?: Date | string;
};
export type CourseSlugRedirectUncheckedCreateWithoutCourseInput = {
    id?: bigint | number;
    oldSlug: string;
    createdAt?: Date | string;
};
export type CourseSlugRedirectCreateOrConnectWithoutCourseInput = {
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
    create: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput>;
};
export type CourseSlugRedirectCreateManyCourseInputEnvelope = {
    data: Prisma.CourseSlugRedirectCreateManyCourseInput | Prisma.CourseSlugRedirectCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type CourseSlugRedirectUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
    update: Prisma.XOR<Prisma.CourseSlugRedirectUpdateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.CourseSlugRedirectCreateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedCreateWithoutCourseInput>;
};
export type CourseSlugRedirectUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
    data: Prisma.XOR<Prisma.CourseSlugRedirectUpdateWithoutCourseInput, Prisma.CourseSlugRedirectUncheckedUpdateWithoutCourseInput>;
};
export type CourseSlugRedirectUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.CourseSlugRedirectScalarWhereInput;
    data: Prisma.XOR<Prisma.CourseSlugRedirectUpdateManyMutationInput, Prisma.CourseSlugRedirectUncheckedUpdateManyWithoutCourseInput>;
};
export type CourseSlugRedirectScalarWhereInput = {
    AND?: Prisma.CourseSlugRedirectScalarWhereInput | Prisma.CourseSlugRedirectScalarWhereInput[];
    OR?: Prisma.CourseSlugRedirectScalarWhereInput[];
    NOT?: Prisma.CourseSlugRedirectScalarWhereInput | Prisma.CourseSlugRedirectScalarWhereInput[];
    id?: Prisma.BigIntFilter<"CourseSlugRedirect"> | bigint | number;
    oldSlug?: Prisma.StringFilter<"CourseSlugRedirect"> | string;
    courseId?: Prisma.StringFilter<"CourseSlugRedirect"> | string;
    createdAt?: Prisma.DateTimeFilter<"CourseSlugRedirect"> | Date | string;
};
export type CourseSlugRedirectCreateManyCourseInput = {
    id?: bigint | number;
    oldSlug: string;
    createdAt?: Date | string;
};
export type CourseSlugRedirectUpdateWithoutCourseInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    oldSlug?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CourseSlugRedirectSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    oldSlug?: boolean;
    courseId?: boolean;
    createdAt?: boolean;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["courseSlugRedirect"]>;
export type CourseSlugRedirectSelectScalar = {
    id?: boolean;
    oldSlug?: boolean;
    courseId?: boolean;
    createdAt?: boolean;
};
export type CourseSlugRedirectOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "oldSlug" | "courseId" | "createdAt", ExtArgs["result"]["courseSlugRedirect"]>;
export type CourseSlugRedirectInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
};
export type $CourseSlugRedirectPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CourseSlugRedirect";
    objects: {
        course: Prisma.$CoursePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        oldSlug: string;
        courseId: string;
        createdAt: Date;
    }, ExtArgs["result"]["courseSlugRedirect"]>;
    composites: {};
};
export type CourseSlugRedirectGetPayload<S extends boolean | null | undefined | CourseSlugRedirectDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload, S>;
export type CourseSlugRedirectCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CourseSlugRedirectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CourseSlugRedirectCountAggregateInputType | true;
};
export interface CourseSlugRedirectDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CourseSlugRedirect'];
        meta: {
            name: 'CourseSlugRedirect';
        };
    };
    /**
     * Find zero or one CourseSlugRedirect that matches the filter.
     * @param {CourseSlugRedirectFindUniqueArgs} args - Arguments to find a CourseSlugRedirect
     * @example
     * // Get one CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CourseSlugRedirectFindUniqueArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one CourseSlugRedirect that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CourseSlugRedirectFindUniqueOrThrowArgs} args - Arguments to find a CourseSlugRedirect
     * @example
     * // Get one CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CourseSlugRedirectFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CourseSlugRedirect that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectFindFirstArgs} args - Arguments to find a CourseSlugRedirect
     * @example
     * // Get one CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CourseSlugRedirectFindFirstArgs>(args?: Prisma.SelectSubset<T, CourseSlugRedirectFindFirstArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CourseSlugRedirect that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectFindFirstOrThrowArgs} args - Arguments to find a CourseSlugRedirect
     * @example
     * // Get one CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CourseSlugRedirectFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CourseSlugRedirectFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more CourseSlugRedirects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CourseSlugRedirects
     * const courseSlugRedirects = await prisma.courseSlugRedirect.findMany()
     *
     * // Get first 10 CourseSlugRedirects
     * const courseSlugRedirects = await prisma.courseSlugRedirect.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const courseSlugRedirectWithIdOnly = await prisma.courseSlugRedirect.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CourseSlugRedirectFindManyArgs>(args?: Prisma.SelectSubset<T, CourseSlugRedirectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a CourseSlugRedirect.
     * @param {CourseSlugRedirectCreateArgs} args - Arguments to create a CourseSlugRedirect.
     * @example
     * // Create one CourseSlugRedirect
     * const CourseSlugRedirect = await prisma.courseSlugRedirect.create({
     *   data: {
     *     // ... data to create a CourseSlugRedirect
     *   }
     * })
     *
     */
    create<T extends CourseSlugRedirectCreateArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectCreateArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many CourseSlugRedirects.
     * @param {CourseSlugRedirectCreateManyArgs} args - Arguments to create many CourseSlugRedirects.
     * @example
     * // Create many CourseSlugRedirects
     * const courseSlugRedirect = await prisma.courseSlugRedirect.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CourseSlugRedirectCreateManyArgs>(args?: Prisma.SelectSubset<T, CourseSlugRedirectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a CourseSlugRedirect.
     * @param {CourseSlugRedirectDeleteArgs} args - Arguments to delete one CourseSlugRedirect.
     * @example
     * // Delete one CourseSlugRedirect
     * const CourseSlugRedirect = await prisma.courseSlugRedirect.delete({
     *   where: {
     *     // ... filter to delete one CourseSlugRedirect
     *   }
     * })
     *
     */
    delete<T extends CourseSlugRedirectDeleteArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectDeleteArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one CourseSlugRedirect.
     * @param {CourseSlugRedirectUpdateArgs} args - Arguments to update one CourseSlugRedirect.
     * @example
     * // Update one CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CourseSlugRedirectUpdateArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectUpdateArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more CourseSlugRedirects.
     * @param {CourseSlugRedirectDeleteManyArgs} args - Arguments to filter CourseSlugRedirects to delete.
     * @example
     * // Delete a few CourseSlugRedirects
     * const { count } = await prisma.courseSlugRedirect.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CourseSlugRedirectDeleteManyArgs>(args?: Prisma.SelectSubset<T, CourseSlugRedirectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CourseSlugRedirects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CourseSlugRedirects
     * const courseSlugRedirect = await prisma.courseSlugRedirect.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CourseSlugRedirectUpdateManyArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one CourseSlugRedirect.
     * @param {CourseSlugRedirectUpsertArgs} args - Arguments to update or create a CourseSlugRedirect.
     * @example
     * // Update or create a CourseSlugRedirect
     * const courseSlugRedirect = await prisma.courseSlugRedirect.upsert({
     *   create: {
     *     // ... data to create a CourseSlugRedirect
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CourseSlugRedirect we want to update
     *   }
     * })
     */
    upsert<T extends CourseSlugRedirectUpsertArgs>(args: Prisma.SelectSubset<T, CourseSlugRedirectUpsertArgs<ExtArgs>>): Prisma.Prisma__CourseSlugRedirectClient<runtime.Types.Result.GetResult<Prisma.$CourseSlugRedirectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of CourseSlugRedirects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectCountArgs} args - Arguments to filter CourseSlugRedirects to count.
     * @example
     * // Count the number of CourseSlugRedirects
     * const count = await prisma.courseSlugRedirect.count({
     *   where: {
     *     // ... the filter for the CourseSlugRedirects we want to count
     *   }
     * })
    **/
    count<T extends CourseSlugRedirectCountArgs>(args?: Prisma.Subset<T, CourseSlugRedirectCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CourseSlugRedirectCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a CourseSlugRedirect.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CourseSlugRedirectAggregateArgs>(args: Prisma.Subset<T, CourseSlugRedirectAggregateArgs>): Prisma.PrismaPromise<GetCourseSlugRedirectAggregateType<T>>;
    /**
     * Group by CourseSlugRedirect.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseSlugRedirectGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CourseSlugRedirectGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CourseSlugRedirectGroupByArgs['orderBy'];
    } : {
        orderBy?: CourseSlugRedirectGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CourseSlugRedirectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourseSlugRedirectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the CourseSlugRedirect model
     */
    readonly fields: CourseSlugRedirectFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for CourseSlugRedirect.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CourseSlugRedirectClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the CourseSlugRedirect model
 */
export interface CourseSlugRedirectFieldRefs {
    readonly id: Prisma.FieldRef<"CourseSlugRedirect", 'BigInt'>;
    readonly oldSlug: Prisma.FieldRef<"CourseSlugRedirect", 'String'>;
    readonly courseId: Prisma.FieldRef<"CourseSlugRedirect", 'String'>;
    readonly createdAt: Prisma.FieldRef<"CourseSlugRedirect", 'DateTime'>;
}
/**
 * CourseSlugRedirect findUnique
 */
export type CourseSlugRedirectFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter, which CourseSlugRedirect to fetch.
     */
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
};
/**
 * CourseSlugRedirect findUniqueOrThrow
 */
export type CourseSlugRedirectFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter, which CourseSlugRedirect to fetch.
     */
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
};
/**
 * CourseSlugRedirect findFirst
 */
export type CourseSlugRedirectFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter, which CourseSlugRedirect to fetch.
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseSlugRedirects to fetch.
     */
    orderBy?: Prisma.CourseSlugRedirectOrderByWithRelationInput | Prisma.CourseSlugRedirectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CourseSlugRedirects.
     */
    cursor?: Prisma.CourseSlugRedirectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseSlugRedirects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseSlugRedirects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseSlugRedirects.
     */
    distinct?: Prisma.CourseSlugRedirectScalarFieldEnum | Prisma.CourseSlugRedirectScalarFieldEnum[];
};
/**
 * CourseSlugRedirect findFirstOrThrow
 */
export type CourseSlugRedirectFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter, which CourseSlugRedirect to fetch.
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseSlugRedirects to fetch.
     */
    orderBy?: Prisma.CourseSlugRedirectOrderByWithRelationInput | Prisma.CourseSlugRedirectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CourseSlugRedirects.
     */
    cursor?: Prisma.CourseSlugRedirectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseSlugRedirects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseSlugRedirects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseSlugRedirects.
     */
    distinct?: Prisma.CourseSlugRedirectScalarFieldEnum | Prisma.CourseSlugRedirectScalarFieldEnum[];
};
/**
 * CourseSlugRedirect findMany
 */
export type CourseSlugRedirectFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter, which CourseSlugRedirects to fetch.
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CourseSlugRedirects to fetch.
     */
    orderBy?: Prisma.CourseSlugRedirectOrderByWithRelationInput | Prisma.CourseSlugRedirectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing CourseSlugRedirects.
     */
    cursor?: Prisma.CourseSlugRedirectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CourseSlugRedirects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CourseSlugRedirects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CourseSlugRedirects.
     */
    distinct?: Prisma.CourseSlugRedirectScalarFieldEnum | Prisma.CourseSlugRedirectScalarFieldEnum[];
};
/**
 * CourseSlugRedirect create
 */
export type CourseSlugRedirectCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * The data needed to create a CourseSlugRedirect.
     */
    data: Prisma.XOR<Prisma.CourseSlugRedirectCreateInput, Prisma.CourseSlugRedirectUncheckedCreateInput>;
};
/**
 * CourseSlugRedirect createMany
 */
export type CourseSlugRedirectCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many CourseSlugRedirects.
     */
    data: Prisma.CourseSlugRedirectCreateManyInput | Prisma.CourseSlugRedirectCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CourseSlugRedirect update
 */
export type CourseSlugRedirectUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * The data needed to update a CourseSlugRedirect.
     */
    data: Prisma.XOR<Prisma.CourseSlugRedirectUpdateInput, Prisma.CourseSlugRedirectUncheckedUpdateInput>;
    /**
     * Choose, which CourseSlugRedirect to update.
     */
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
};
/**
 * CourseSlugRedirect updateMany
 */
export type CourseSlugRedirectUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update CourseSlugRedirects.
     */
    data: Prisma.XOR<Prisma.CourseSlugRedirectUpdateManyMutationInput, Prisma.CourseSlugRedirectUncheckedUpdateManyInput>;
    /**
     * Filter which CourseSlugRedirects to update
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * Limit how many CourseSlugRedirects to update.
     */
    limit?: number;
};
/**
 * CourseSlugRedirect upsert
 */
export type CourseSlugRedirectUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * The filter to search for the CourseSlugRedirect to update in case it exists.
     */
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
    /**
     * In case the CourseSlugRedirect found by the `where` argument doesn't exist, create a new CourseSlugRedirect with this data.
     */
    create: Prisma.XOR<Prisma.CourseSlugRedirectCreateInput, Prisma.CourseSlugRedirectUncheckedCreateInput>;
    /**
     * In case the CourseSlugRedirect was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CourseSlugRedirectUpdateInput, Prisma.CourseSlugRedirectUncheckedUpdateInput>;
};
/**
 * CourseSlugRedirect delete
 */
export type CourseSlugRedirectDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
    /**
     * Filter which CourseSlugRedirect to delete.
     */
    where: Prisma.CourseSlugRedirectWhereUniqueInput;
};
/**
 * CourseSlugRedirect deleteMany
 */
export type CourseSlugRedirectDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CourseSlugRedirects to delete
     */
    where?: Prisma.CourseSlugRedirectWhereInput;
    /**
     * Limit how many CourseSlugRedirects to delete.
     */
    limit?: number;
};
/**
 * CourseSlugRedirect without action
 */
export type CourseSlugRedirectDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseSlugRedirect
     */
    select?: Prisma.CourseSlugRedirectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CourseSlugRedirect
     */
    omit?: Prisma.CourseSlugRedirectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CourseSlugRedirectInclude<ExtArgs> | null;
};
