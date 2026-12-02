import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model ContentRevisionAttachment
 * "Other files" (T-04): downloadable attachments of a lesson revision.
 * Copied to the new draft by the app when a draft is started.
 */
export type ContentRevisionAttachmentModel = runtime.Types.Result.DefaultSelection<Prisma.$ContentRevisionAttachmentPayload>;
export type AggregateContentRevisionAttachment = {
    _count: ContentRevisionAttachmentCountAggregateOutputType | null;
    _avg: ContentRevisionAttachmentAvgAggregateOutputType | null;
    _sum: ContentRevisionAttachmentSumAggregateOutputType | null;
    _min: ContentRevisionAttachmentMinAggregateOutputType | null;
    _max: ContentRevisionAttachmentMaxAggregateOutputType | null;
};
export type ContentRevisionAttachmentAvgAggregateOutputType = {
    sortOrder: number | null;
};
export type ContentRevisionAttachmentSumAggregateOutputType = {
    sortOrder: number | null;
};
export type ContentRevisionAttachmentMinAggregateOutputType = {
    id: string | null;
    revisionId: string | null;
    mediaAssetId: string | null;
    label: string | null;
    sortOrder: number | null;
    createdAt: Date | null;
};
export type ContentRevisionAttachmentMaxAggregateOutputType = {
    id: string | null;
    revisionId: string | null;
    mediaAssetId: string | null;
    label: string | null;
    sortOrder: number | null;
    createdAt: Date | null;
};
export type ContentRevisionAttachmentCountAggregateOutputType = {
    id: number;
    revisionId: number;
    mediaAssetId: number;
    label: number;
    sortOrder: number;
    createdAt: number;
    _all: number;
};
export type ContentRevisionAttachmentAvgAggregateInputType = {
    sortOrder?: true;
};
export type ContentRevisionAttachmentSumAggregateInputType = {
    sortOrder?: true;
};
export type ContentRevisionAttachmentMinAggregateInputType = {
    id?: true;
    revisionId?: true;
    mediaAssetId?: true;
    label?: true;
    sortOrder?: true;
    createdAt?: true;
};
export type ContentRevisionAttachmentMaxAggregateInputType = {
    id?: true;
    revisionId?: true;
    mediaAssetId?: true;
    label?: true;
    sortOrder?: true;
    createdAt?: true;
};
export type ContentRevisionAttachmentCountAggregateInputType = {
    id?: true;
    revisionId?: true;
    mediaAssetId?: true;
    label?: true;
    sortOrder?: true;
    createdAt?: true;
    _all?: true;
};
export type ContentRevisionAttachmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentRevisionAttachment to aggregate.
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisionAttachments to fetch.
     */
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithRelationInput | Prisma.ContentRevisionAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisionAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisionAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ContentRevisionAttachments
    **/
    _count?: true | ContentRevisionAttachmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ContentRevisionAttachmentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ContentRevisionAttachmentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ContentRevisionAttachmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ContentRevisionAttachmentMaxAggregateInputType;
};
export type GetContentRevisionAttachmentAggregateType<T extends ContentRevisionAttachmentAggregateArgs> = {
    [P in keyof T & keyof AggregateContentRevisionAttachment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateContentRevisionAttachment[P]> : Prisma.GetScalarType<T[P], AggregateContentRevisionAttachment[P]>;
};
export type ContentRevisionAttachmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithAggregationInput | Prisma.ContentRevisionAttachmentOrderByWithAggregationInput[];
    by: Prisma.ContentRevisionAttachmentScalarFieldEnum[] | Prisma.ContentRevisionAttachmentScalarFieldEnum;
    having?: Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ContentRevisionAttachmentCountAggregateInputType | true;
    _avg?: ContentRevisionAttachmentAvgAggregateInputType;
    _sum?: ContentRevisionAttachmentSumAggregateInputType;
    _min?: ContentRevisionAttachmentMinAggregateInputType;
    _max?: ContentRevisionAttachmentMaxAggregateInputType;
};
export type ContentRevisionAttachmentGroupByOutputType = {
    id: string;
    revisionId: string;
    mediaAssetId: string;
    label: string | null;
    sortOrder: number;
    createdAt: Date;
    _count: ContentRevisionAttachmentCountAggregateOutputType | null;
    _avg: ContentRevisionAttachmentAvgAggregateOutputType | null;
    _sum: ContentRevisionAttachmentSumAggregateOutputType | null;
    _min: ContentRevisionAttachmentMinAggregateOutputType | null;
    _max: ContentRevisionAttachmentMaxAggregateOutputType | null;
};
export type GetContentRevisionAttachmentGroupByPayload<T extends ContentRevisionAttachmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ContentRevisionAttachmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ContentRevisionAttachmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ContentRevisionAttachmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ContentRevisionAttachmentGroupByOutputType[P]>;
}>>;
export type ContentRevisionAttachmentWhereInput = {
    AND?: Prisma.ContentRevisionAttachmentWhereInput | Prisma.ContentRevisionAttachmentWhereInput[];
    OR?: Prisma.ContentRevisionAttachmentWhereInput[];
    NOT?: Prisma.ContentRevisionAttachmentWhereInput | Prisma.ContentRevisionAttachmentWhereInput[];
    id?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    revisionId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    mediaAssetId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    label?: Prisma.StringNullableFilter<"ContentRevisionAttachment"> | string | null;
    sortOrder?: Prisma.IntFilter<"ContentRevisionAttachment"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevisionAttachment"> | Date | string;
    revision?: Prisma.XOR<Prisma.ContentRevisionScalarRelationFilter, Prisma.ContentRevisionWhereInput>;
    mediaAsset?: Prisma.XOR<Prisma.MediaAssetScalarRelationFilter, Prisma.MediaAssetWhereInput>;
};
export type ContentRevisionAttachmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    revisionId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    label?: Prisma.SortOrderInput | Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    revision?: Prisma.ContentRevisionOrderByWithRelationInput;
    mediaAsset?: Prisma.MediaAssetOrderByWithRelationInput;
    _relevance?: Prisma.ContentRevisionAttachmentOrderByRelevanceInput;
};
export type ContentRevisionAttachmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    revisionId_mediaAssetId?: Prisma.ContentRevisionAttachmentRevisionIdMediaAssetIdCompoundUniqueInput;
    AND?: Prisma.ContentRevisionAttachmentWhereInput | Prisma.ContentRevisionAttachmentWhereInput[];
    OR?: Prisma.ContentRevisionAttachmentWhereInput[];
    NOT?: Prisma.ContentRevisionAttachmentWhereInput | Prisma.ContentRevisionAttachmentWhereInput[];
    revisionId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    mediaAssetId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    label?: Prisma.StringNullableFilter<"ContentRevisionAttachment"> | string | null;
    sortOrder?: Prisma.IntFilter<"ContentRevisionAttachment"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevisionAttachment"> | Date | string;
    revision?: Prisma.XOR<Prisma.ContentRevisionScalarRelationFilter, Prisma.ContentRevisionWhereInput>;
    mediaAsset?: Prisma.XOR<Prisma.MediaAssetScalarRelationFilter, Prisma.MediaAssetWhereInput>;
}, "id" | "revisionId_mediaAssetId">;
export type ContentRevisionAttachmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    revisionId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    label?: Prisma.SortOrderInput | Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ContentRevisionAttachmentCountOrderByAggregateInput;
    _avg?: Prisma.ContentRevisionAttachmentAvgOrderByAggregateInput;
    _max?: Prisma.ContentRevisionAttachmentMaxOrderByAggregateInput;
    _min?: Prisma.ContentRevisionAttachmentMinOrderByAggregateInput;
    _sum?: Prisma.ContentRevisionAttachmentSumOrderByAggregateInput;
};
export type ContentRevisionAttachmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput | Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput | Prisma.ContentRevisionAttachmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ContentRevisionAttachment"> | string;
    revisionId?: Prisma.StringWithAggregatesFilter<"ContentRevisionAttachment"> | string;
    mediaAssetId?: Prisma.StringWithAggregatesFilter<"ContentRevisionAttachment"> | string;
    label?: Prisma.StringNullableWithAggregatesFilter<"ContentRevisionAttachment"> | string | null;
    sortOrder?: Prisma.IntWithAggregatesFilter<"ContentRevisionAttachment"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ContentRevisionAttachment"> | Date | string;
};
export type ContentRevisionAttachmentCreateInput = {
    id?: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
    revision: Prisma.ContentRevisionCreateNestedOneWithoutAttachmentsInput;
    mediaAsset: Prisma.MediaAssetCreateNestedOneWithoutAttachmentsInput;
};
export type ContentRevisionAttachmentUncheckedCreateInput = {
    id?: string;
    revisionId: string;
    mediaAssetId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revision?: Prisma.ContentRevisionUpdateOneRequiredWithoutAttachmentsNestedInput;
    mediaAsset?: Prisma.MediaAssetUpdateOneRequiredWithoutAttachmentsNestedInput;
};
export type ContentRevisionAttachmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionId?: Prisma.StringFieldUpdateOperationsInput | string;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentCreateManyInput = {
    id?: string;
    revisionId: string;
    mediaAssetId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionId?: Prisma.StringFieldUpdateOperationsInput | string;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentListRelationFilter = {
    every?: Prisma.ContentRevisionAttachmentWhereInput;
    some?: Prisma.ContentRevisionAttachmentWhereInput;
    none?: Prisma.ContentRevisionAttachmentWhereInput;
};
export type ContentRevisionAttachmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentOrderByRelevanceInput = {
    fields: Prisma.ContentRevisionAttachmentOrderByRelevanceFieldEnum | Prisma.ContentRevisionAttachmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type ContentRevisionAttachmentRevisionIdMediaAssetIdCompoundUniqueInput = {
    revisionId: string;
    mediaAssetId: string;
};
export type ContentRevisionAttachmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revisionId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentAvgOrderByAggregateInput = {
    sortOrder?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revisionId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revisionId?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentSumOrderByAggregateInput = {
    sortOrder?: Prisma.SortOrder;
};
export type ContentRevisionAttachmentCreateNestedManyWithoutRevisionInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput> | Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyRevisionInputEnvelope;
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
};
export type ContentRevisionAttachmentUncheckedCreateNestedManyWithoutRevisionInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput> | Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyRevisionInputEnvelope;
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
};
export type ContentRevisionAttachmentUpdateManyWithoutRevisionNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput> | Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput[];
    upsert?: Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutRevisionInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyRevisionInputEnvelope;
    set?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    delete?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    update?: Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutRevisionInput[];
    updateMany?: Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutRevisionInput[];
    deleteMany?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
};
export type ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput> | Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput[];
    upsert?: Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutRevisionInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyRevisionInputEnvelope;
    set?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    delete?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    update?: Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutRevisionInput[];
    updateMany?: Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutRevisionInput | Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutRevisionInput[];
    deleteMany?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
};
export type ContentRevisionAttachmentCreateNestedManyWithoutMediaAssetInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyMediaAssetInputEnvelope;
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
};
export type ContentRevisionAttachmentUncheckedCreateNestedManyWithoutMediaAssetInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyMediaAssetInputEnvelope;
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
};
export type ContentRevisionAttachmentUpdateManyWithoutMediaAssetNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput[];
    upsert?: Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyMediaAssetInputEnvelope;
    set?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    delete?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    update?: Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutMediaAssetInput[];
    updateMany?: Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutMediaAssetInput[];
    deleteMany?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
};
export type ContentRevisionAttachmentUncheckedUpdateManyWithoutMediaAssetNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput[];
    upsert?: Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpsertWithWhereUniqueWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionAttachmentCreateManyMediaAssetInputEnvelope;
    set?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    delete?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    connect?: Prisma.ContentRevisionAttachmentWhereUniqueInput | Prisma.ContentRevisionAttachmentWhereUniqueInput[];
    update?: Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpdateWithWhereUniqueWithoutMediaAssetInput[];
    updateMany?: Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutMediaAssetInput | Prisma.ContentRevisionAttachmentUpdateManyWithWhereWithoutMediaAssetInput[];
    deleteMany?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
};
export type ContentRevisionAttachmentCreateWithoutRevisionInput = {
    id?: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
    mediaAsset: Prisma.MediaAssetCreateNestedOneWithoutAttachmentsInput;
};
export type ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput = {
    id?: string;
    mediaAssetId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentCreateOrConnectWithoutRevisionInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput>;
};
export type ContentRevisionAttachmentCreateManyRevisionInputEnvelope = {
    data: Prisma.ContentRevisionAttachmentCreateManyRevisionInput | Prisma.ContentRevisionAttachmentCreateManyRevisionInput[];
    skipDuplicates?: boolean;
};
export type ContentRevisionAttachmentUpsertWithWhereUniqueWithoutRevisionInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedUpdateWithoutRevisionInput>;
    create: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutRevisionInput>;
};
export type ContentRevisionAttachmentUpdateWithWhereUniqueWithoutRevisionInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateWithoutRevisionInput, Prisma.ContentRevisionAttachmentUncheckedUpdateWithoutRevisionInput>;
};
export type ContentRevisionAttachmentUpdateManyWithWhereWithoutRevisionInput = {
    where: Prisma.ContentRevisionAttachmentScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateManyMutationInput, Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionInput>;
};
export type ContentRevisionAttachmentScalarWhereInput = {
    AND?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
    OR?: Prisma.ContentRevisionAttachmentScalarWhereInput[];
    NOT?: Prisma.ContentRevisionAttachmentScalarWhereInput | Prisma.ContentRevisionAttachmentScalarWhereInput[];
    id?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    revisionId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    mediaAssetId?: Prisma.StringFilter<"ContentRevisionAttachment"> | string;
    label?: Prisma.StringNullableFilter<"ContentRevisionAttachment"> | string | null;
    sortOrder?: Prisma.IntFilter<"ContentRevisionAttachment"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevisionAttachment"> | Date | string;
};
export type ContentRevisionAttachmentCreateWithoutMediaAssetInput = {
    id?: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
    revision: Prisma.ContentRevisionCreateNestedOneWithoutAttachmentsInput;
};
export type ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput = {
    id?: string;
    revisionId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentCreateOrConnectWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput>;
};
export type ContentRevisionAttachmentCreateManyMediaAssetInputEnvelope = {
    data: Prisma.ContentRevisionAttachmentCreateManyMediaAssetInput | Prisma.ContentRevisionAttachmentCreateManyMediaAssetInput[];
    skipDuplicates?: boolean;
};
export type ContentRevisionAttachmentUpsertWithWhereUniqueWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedUpdateWithoutMediaAssetInput>;
    create: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedCreateWithoutMediaAssetInput>;
};
export type ContentRevisionAttachmentUpdateWithWhereUniqueWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateWithoutMediaAssetInput, Prisma.ContentRevisionAttachmentUncheckedUpdateWithoutMediaAssetInput>;
};
export type ContentRevisionAttachmentUpdateManyWithWhereWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionAttachmentScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateManyMutationInput, Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutMediaAssetInput>;
};
export type ContentRevisionAttachmentCreateManyRevisionInput = {
    id?: string;
    mediaAssetId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentUpdateWithoutRevisionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    mediaAsset?: Prisma.MediaAssetUpdateOneRequiredWithoutAttachmentsNestedInput;
};
export type ContentRevisionAttachmentUncheckedUpdateWithoutRevisionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mediaAssetId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentCreateManyMediaAssetInput = {
    id?: string;
    revisionId: string;
    label?: string | null;
    sortOrder?: number;
    createdAt?: Date | string;
};
export type ContentRevisionAttachmentUpdateWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revision?: Prisma.ContentRevisionUpdateOneRequiredWithoutAttachmentsNestedInput;
};
export type ContentRevisionAttachmentUncheckedUpdateWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentUncheckedUpdateManyWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionId?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionAttachmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    revisionId?: boolean;
    mediaAssetId?: boolean;
    label?: boolean;
    sortOrder?: boolean;
    createdAt?: boolean;
    revision?: boolean | Prisma.ContentRevisionDefaultArgs<ExtArgs>;
    mediaAsset?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["contentRevisionAttachment"]>;
export type ContentRevisionAttachmentSelectScalar = {
    id?: boolean;
    revisionId?: boolean;
    mediaAssetId?: boolean;
    label?: boolean;
    sortOrder?: boolean;
    createdAt?: boolean;
};
export type ContentRevisionAttachmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "revisionId" | "mediaAssetId" | "label" | "sortOrder" | "createdAt", ExtArgs["result"]["contentRevisionAttachment"]>;
export type ContentRevisionAttachmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    revision?: boolean | Prisma.ContentRevisionDefaultArgs<ExtArgs>;
    mediaAsset?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
};
export type $ContentRevisionAttachmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ContentRevisionAttachment";
    objects: {
        revision: Prisma.$ContentRevisionPayload<ExtArgs>;
        mediaAsset: Prisma.$MediaAssetPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        revisionId: string;
        mediaAssetId: string;
        label: string | null;
        sortOrder: number;
        createdAt: Date;
    }, ExtArgs["result"]["contentRevisionAttachment"]>;
    composites: {};
};
export type ContentRevisionAttachmentGetPayload<S extends boolean | null | undefined | ContentRevisionAttachmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload, S>;
export type ContentRevisionAttachmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ContentRevisionAttachmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ContentRevisionAttachmentCountAggregateInputType | true;
};
export interface ContentRevisionAttachmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ContentRevisionAttachment'];
        meta: {
            name: 'ContentRevisionAttachment';
        };
    };
    /**
     * Find zero or one ContentRevisionAttachment that matches the filter.
     * @param {ContentRevisionAttachmentFindUniqueArgs} args - Arguments to find a ContentRevisionAttachment
     * @example
     * // Get one ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContentRevisionAttachmentFindUniqueArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ContentRevisionAttachment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContentRevisionAttachmentFindUniqueOrThrowArgs} args - Arguments to find a ContentRevisionAttachment
     * @example
     * // Get one ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContentRevisionAttachmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentRevisionAttachment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentFindFirstArgs} args - Arguments to find a ContentRevisionAttachment
     * @example
     * // Get one ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContentRevisionAttachmentFindFirstArgs>(args?: Prisma.SelectSubset<T, ContentRevisionAttachmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentRevisionAttachment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentFindFirstOrThrowArgs} args - Arguments to find a ContentRevisionAttachment
     * @example
     * // Get one ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContentRevisionAttachmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ContentRevisionAttachmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ContentRevisionAttachments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContentRevisionAttachments
     * const contentRevisionAttachments = await prisma.contentRevisionAttachment.findMany()
     *
     * // Get first 10 ContentRevisionAttachments
     * const contentRevisionAttachments = await prisma.contentRevisionAttachment.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const contentRevisionAttachmentWithIdOnly = await prisma.contentRevisionAttachment.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ContentRevisionAttachmentFindManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionAttachmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ContentRevisionAttachment.
     * @param {ContentRevisionAttachmentCreateArgs} args - Arguments to create a ContentRevisionAttachment.
     * @example
     * // Create one ContentRevisionAttachment
     * const ContentRevisionAttachment = await prisma.contentRevisionAttachment.create({
     *   data: {
     *     // ... data to create a ContentRevisionAttachment
     *   }
     * })
     *
     */
    create<T extends ContentRevisionAttachmentCreateArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentCreateArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ContentRevisionAttachments.
     * @param {ContentRevisionAttachmentCreateManyArgs} args - Arguments to create many ContentRevisionAttachments.
     * @example
     * // Create many ContentRevisionAttachments
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ContentRevisionAttachmentCreateManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionAttachmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a ContentRevisionAttachment.
     * @param {ContentRevisionAttachmentDeleteArgs} args - Arguments to delete one ContentRevisionAttachment.
     * @example
     * // Delete one ContentRevisionAttachment
     * const ContentRevisionAttachment = await prisma.contentRevisionAttachment.delete({
     *   where: {
     *     // ... filter to delete one ContentRevisionAttachment
     *   }
     * })
     *
     */
    delete<T extends ContentRevisionAttachmentDeleteArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentDeleteArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ContentRevisionAttachment.
     * @param {ContentRevisionAttachmentUpdateArgs} args - Arguments to update one ContentRevisionAttachment.
     * @example
     * // Update one ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ContentRevisionAttachmentUpdateArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentUpdateArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ContentRevisionAttachments.
     * @param {ContentRevisionAttachmentDeleteManyArgs} args - Arguments to filter ContentRevisionAttachments to delete.
     * @example
     * // Delete a few ContentRevisionAttachments
     * const { count } = await prisma.contentRevisionAttachment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ContentRevisionAttachmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionAttachmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ContentRevisionAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContentRevisionAttachments
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ContentRevisionAttachmentUpdateManyArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one ContentRevisionAttachment.
     * @param {ContentRevisionAttachmentUpsertArgs} args - Arguments to update or create a ContentRevisionAttachment.
     * @example
     * // Update or create a ContentRevisionAttachment
     * const contentRevisionAttachment = await prisma.contentRevisionAttachment.upsert({
     *   create: {
     *     // ... data to create a ContentRevisionAttachment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContentRevisionAttachment we want to update
     *   }
     * })
     */
    upsert<T extends ContentRevisionAttachmentUpsertArgs>(args: Prisma.SelectSubset<T, ContentRevisionAttachmentUpsertArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionAttachmentClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ContentRevisionAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentCountArgs} args - Arguments to filter ContentRevisionAttachments to count.
     * @example
     * // Count the number of ContentRevisionAttachments
     * const count = await prisma.contentRevisionAttachment.count({
     *   where: {
     *     // ... the filter for the ContentRevisionAttachments we want to count
     *   }
     * })
    **/
    count<T extends ContentRevisionAttachmentCountArgs>(args?: Prisma.Subset<T, ContentRevisionAttachmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ContentRevisionAttachmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ContentRevisionAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ContentRevisionAttachmentAggregateArgs>(args: Prisma.Subset<T, ContentRevisionAttachmentAggregateArgs>): Prisma.PrismaPromise<GetContentRevisionAttachmentAggregateType<T>>;
    /**
     * Group by ContentRevisionAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAttachmentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ContentRevisionAttachmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ContentRevisionAttachmentGroupByArgs['orderBy'];
    } : {
        orderBy?: ContentRevisionAttachmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ContentRevisionAttachmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentRevisionAttachmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ContentRevisionAttachment model
     */
    readonly fields: ContentRevisionAttachmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ContentRevisionAttachment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ContentRevisionAttachmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    revision<T extends Prisma.ContentRevisionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentRevisionDefaultArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    mediaAsset<T extends Prisma.MediaAssetDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAssetDefaultArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the ContentRevisionAttachment model
 */
export interface ContentRevisionAttachmentFieldRefs {
    readonly id: Prisma.FieldRef<"ContentRevisionAttachment", 'String'>;
    readonly revisionId: Prisma.FieldRef<"ContentRevisionAttachment", 'String'>;
    readonly mediaAssetId: Prisma.FieldRef<"ContentRevisionAttachment", 'String'>;
    readonly label: Prisma.FieldRef<"ContentRevisionAttachment", 'String'>;
    readonly sortOrder: Prisma.FieldRef<"ContentRevisionAttachment", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"ContentRevisionAttachment", 'DateTime'>;
}
/**
 * ContentRevisionAttachment findUnique
 */
export type ContentRevisionAttachmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisionAttachment to fetch.
     */
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
};
/**
 * ContentRevisionAttachment findUniqueOrThrow
 */
export type ContentRevisionAttachmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisionAttachment to fetch.
     */
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
};
/**
 * ContentRevisionAttachment findFirst
 */
export type ContentRevisionAttachmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisionAttachment to fetch.
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisionAttachments to fetch.
     */
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithRelationInput | Prisma.ContentRevisionAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentRevisionAttachments.
     */
    cursor?: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisionAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisionAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisionAttachments.
     */
    distinct?: Prisma.ContentRevisionAttachmentScalarFieldEnum | Prisma.ContentRevisionAttachmentScalarFieldEnum[];
};
/**
 * ContentRevisionAttachment findFirstOrThrow
 */
export type ContentRevisionAttachmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisionAttachment to fetch.
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisionAttachments to fetch.
     */
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithRelationInput | Prisma.ContentRevisionAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentRevisionAttachments.
     */
    cursor?: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisionAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisionAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisionAttachments.
     */
    distinct?: Prisma.ContentRevisionAttachmentScalarFieldEnum | Prisma.ContentRevisionAttachmentScalarFieldEnum[];
};
/**
 * ContentRevisionAttachment findMany
 */
export type ContentRevisionAttachmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisionAttachments to fetch.
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisionAttachments to fetch.
     */
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithRelationInput | Prisma.ContentRevisionAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ContentRevisionAttachments.
     */
    cursor?: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisionAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisionAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisionAttachments.
     */
    distinct?: Prisma.ContentRevisionAttachmentScalarFieldEnum | Prisma.ContentRevisionAttachmentScalarFieldEnum[];
};
/**
 * ContentRevisionAttachment create
 */
export type ContentRevisionAttachmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * The data needed to create a ContentRevisionAttachment.
     */
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateInput, Prisma.ContentRevisionAttachmentUncheckedCreateInput>;
};
/**
 * ContentRevisionAttachment createMany
 */
export type ContentRevisionAttachmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContentRevisionAttachments.
     */
    data: Prisma.ContentRevisionAttachmentCreateManyInput | Prisma.ContentRevisionAttachmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ContentRevisionAttachment update
 */
export type ContentRevisionAttachmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * The data needed to update a ContentRevisionAttachment.
     */
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateInput, Prisma.ContentRevisionAttachmentUncheckedUpdateInput>;
    /**
     * Choose, which ContentRevisionAttachment to update.
     */
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
};
/**
 * ContentRevisionAttachment updateMany
 */
export type ContentRevisionAttachmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ContentRevisionAttachments.
     */
    data: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateManyMutationInput, Prisma.ContentRevisionAttachmentUncheckedUpdateManyInput>;
    /**
     * Filter which ContentRevisionAttachments to update
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * Limit how many ContentRevisionAttachments to update.
     */
    limit?: number;
};
/**
 * ContentRevisionAttachment upsert
 */
export type ContentRevisionAttachmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * The filter to search for the ContentRevisionAttachment to update in case it exists.
     */
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    /**
     * In case the ContentRevisionAttachment found by the `where` argument doesn't exist, create a new ContentRevisionAttachment with this data.
     */
    create: Prisma.XOR<Prisma.ContentRevisionAttachmentCreateInput, Prisma.ContentRevisionAttachmentUncheckedCreateInput>;
    /**
     * In case the ContentRevisionAttachment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ContentRevisionAttachmentUpdateInput, Prisma.ContentRevisionAttachmentUncheckedUpdateInput>;
};
/**
 * ContentRevisionAttachment delete
 */
export type ContentRevisionAttachmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
    /**
     * Filter which ContentRevisionAttachment to delete.
     */
    where: Prisma.ContentRevisionAttachmentWhereUniqueInput;
};
/**
 * ContentRevisionAttachment deleteMany
 */
export type ContentRevisionAttachmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentRevisionAttachments to delete
     */
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    /**
     * Limit how many ContentRevisionAttachments to delete.
     */
    limit?: number;
};
/**
 * ContentRevisionAttachment without action
 */
export type ContentRevisionAttachmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionAttachment
     */
    select?: Prisma.ContentRevisionAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevisionAttachment
     */
    omit?: Prisma.ContentRevisionAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionAttachmentInclude<ExtArgs> | null;
};
