import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model ContentRevision
 * Draft / live versions of a LESSON body (T-06). At most one DRAFT and one
 * PUBLISHED per lesson. PUBLISHED and SUPERSEDED rows are immutable; the only
 * allowed change is PUBLISHED → SUPERSEDED. Published history = CA-04 history.
 */
export type ContentRevisionModel = runtime.Types.Result.DefaultSelection<Prisma.$ContentRevisionPayload>;
export type AggregateContentRevision = {
    _count: ContentRevisionCountAggregateOutputType | null;
    _avg: ContentRevisionAvgAggregateOutputType | null;
    _sum: ContentRevisionSumAggregateOutputType | null;
    _min: ContentRevisionMinAggregateOutputType | null;
    _max: ContentRevisionMaxAggregateOutputType | null;
};
export type ContentRevisionAvgAggregateOutputType = {
    revisionNo: number | null;
    estimatedMinutes: number | null;
    lockVersion: number | null;
};
export type ContentRevisionSumAggregateOutputType = {
    revisionNo: number | null;
    estimatedMinutes: number | null;
    lockVersion: number | null;
};
export type ContentRevisionMinAggregateOutputType = {
    id: string | null;
    nodeId: string | null;
    courseId: string | null;
    revisionNo: number | null;
    status: $Enums.RevisionStatus | null;
    contentKind: $Enums.ContentKind | null;
    title: string | null;
    mediaAssetId: string | null;
    estimatedMinutes: number | null;
    createdById: string | null;
    updatedById: string | null;
    publishedAt: Date | null;
    publishedById: string | null;
    supersededAt: Date | null;
    draftGuard: boolean | null;
    publishedGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ContentRevisionMaxAggregateOutputType = {
    id: string | null;
    nodeId: string | null;
    courseId: string | null;
    revisionNo: number | null;
    status: $Enums.RevisionStatus | null;
    contentKind: $Enums.ContentKind | null;
    title: string | null;
    mediaAssetId: string | null;
    estimatedMinutes: number | null;
    createdById: string | null;
    updatedById: string | null;
    publishedAt: Date | null;
    publishedById: string | null;
    supersededAt: Date | null;
    draftGuard: boolean | null;
    publishedGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ContentRevisionCountAggregateOutputType = {
    id: number;
    nodeId: number;
    courseId: number;
    revisionNo: number;
    status: number;
    contentKind: number;
    title: number;
    body: number;
    mediaAssetId: number;
    estimatedMinutes: number;
    createdById: number;
    updatedById: number;
    publishedAt: number;
    publishedById: number;
    supersededAt: number;
    draftGuard: number;
    publishedGuard: number;
    lockVersion: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ContentRevisionAvgAggregateInputType = {
    revisionNo?: true;
    estimatedMinutes?: true;
    lockVersion?: true;
};
export type ContentRevisionSumAggregateInputType = {
    revisionNo?: true;
    estimatedMinutes?: true;
    lockVersion?: true;
};
export type ContentRevisionMinAggregateInputType = {
    id?: true;
    nodeId?: true;
    courseId?: true;
    revisionNo?: true;
    status?: true;
    contentKind?: true;
    title?: true;
    mediaAssetId?: true;
    estimatedMinutes?: true;
    createdById?: true;
    updatedById?: true;
    publishedAt?: true;
    publishedById?: true;
    supersededAt?: true;
    draftGuard?: true;
    publishedGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ContentRevisionMaxAggregateInputType = {
    id?: true;
    nodeId?: true;
    courseId?: true;
    revisionNo?: true;
    status?: true;
    contentKind?: true;
    title?: true;
    mediaAssetId?: true;
    estimatedMinutes?: true;
    createdById?: true;
    updatedById?: true;
    publishedAt?: true;
    publishedById?: true;
    supersededAt?: true;
    draftGuard?: true;
    publishedGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ContentRevisionCountAggregateInputType = {
    id?: true;
    nodeId?: true;
    courseId?: true;
    revisionNo?: true;
    status?: true;
    contentKind?: true;
    title?: true;
    body?: true;
    mediaAssetId?: true;
    estimatedMinutes?: true;
    createdById?: true;
    updatedById?: true;
    publishedAt?: true;
    publishedById?: true;
    supersededAt?: true;
    draftGuard?: true;
    publishedGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ContentRevisionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentRevision to aggregate.
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisions to fetch.
     */
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ContentRevisions
    **/
    _count?: true | ContentRevisionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ContentRevisionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ContentRevisionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ContentRevisionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ContentRevisionMaxAggregateInputType;
};
export type GetContentRevisionAggregateType<T extends ContentRevisionAggregateArgs> = {
    [P in keyof T & keyof AggregateContentRevision]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateContentRevision[P]> : Prisma.GetScalarType<T[P], AggregateContentRevision[P]>;
};
export type ContentRevisionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentRevisionWhereInput;
    orderBy?: Prisma.ContentRevisionOrderByWithAggregationInput | Prisma.ContentRevisionOrderByWithAggregationInput[];
    by: Prisma.ContentRevisionScalarFieldEnum[] | Prisma.ContentRevisionScalarFieldEnum;
    having?: Prisma.ContentRevisionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ContentRevisionCountAggregateInputType | true;
    _avg?: ContentRevisionAvgAggregateInputType;
    _sum?: ContentRevisionSumAggregateInputType;
    _min?: ContentRevisionMinAggregateInputType;
    _max?: ContentRevisionMaxAggregateInputType;
};
export type ContentRevisionGroupByOutputType = {
    id: string;
    nodeId: string;
    courseId: string;
    revisionNo: number;
    status: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body: runtime.JsonValue | null;
    mediaAssetId: string | null;
    estimatedMinutes: number | null;
    createdById: string;
    updatedById: string | null;
    publishedAt: Date | null;
    publishedById: string | null;
    supersededAt: Date | null;
    draftGuard: boolean | null;
    publishedGuard: boolean | null;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
    _count: ContentRevisionCountAggregateOutputType | null;
    _avg: ContentRevisionAvgAggregateOutputType | null;
    _sum: ContentRevisionSumAggregateOutputType | null;
    _min: ContentRevisionMinAggregateOutputType | null;
    _max: ContentRevisionMaxAggregateOutputType | null;
};
export type GetContentRevisionGroupByPayload<T extends ContentRevisionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ContentRevisionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ContentRevisionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ContentRevisionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ContentRevisionGroupByOutputType[P]>;
}>>;
export type ContentRevisionWhereInput = {
    AND?: Prisma.ContentRevisionWhereInput | Prisma.ContentRevisionWhereInput[];
    OR?: Prisma.ContentRevisionWhereInput[];
    NOT?: Prisma.ContentRevisionWhereInput | Prisma.ContentRevisionWhereInput[];
    id?: Prisma.StringFilter<"ContentRevision"> | string;
    nodeId?: Prisma.StringFilter<"ContentRevision"> | string;
    courseId?: Prisma.StringFilter<"ContentRevision"> | string;
    revisionNo?: Prisma.IntFilter<"ContentRevision"> | number;
    status?: Prisma.EnumRevisionStatusFilter<"ContentRevision"> | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFilter<"ContentRevision"> | $Enums.ContentKind;
    title?: Prisma.StringFilter<"ContentRevision"> | string;
    body?: Prisma.JsonNullableFilter<"ContentRevision">;
    mediaAssetId?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    estimatedMinutes?: Prisma.IntNullableFilter<"ContentRevision"> | number | null;
    createdById?: Prisma.StringFilter<"ContentRevision"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    publishedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    supersededAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    draftGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    publishedGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentRevision"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
    node?: Prisma.XOR<Prisma.ContentNodeScalarRelationFilter, Prisma.ContentNodeWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    mediaAsset?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    attachments?: Prisma.ContentRevisionAttachmentListRelationFilter;
};
export type ContentRevisionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    revisionNo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    contentKind?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    body?: Prisma.SortOrderInput | Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    supersededAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    draftGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    node?: Prisma.ContentNodeOrderByWithRelationInput;
    course?: Prisma.CourseOrderByWithRelationInput;
    mediaAsset?: Prisma.MediaAssetOrderByWithRelationInput;
    attachments?: Prisma.ContentRevisionAttachmentOrderByRelationAggregateInput;
    _relevance?: Prisma.ContentRevisionOrderByRelevanceInput;
};
export type ContentRevisionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    nodeId_revisionNo?: Prisma.ContentRevisionNodeIdRevisionNoCompoundUniqueInput;
    nodeId_draftGuard?: Prisma.ContentRevisionNodeIdDraftGuardCompoundUniqueInput;
    nodeId_publishedGuard?: Prisma.ContentRevisionNodeIdPublishedGuardCompoundUniqueInput;
    AND?: Prisma.ContentRevisionWhereInput | Prisma.ContentRevisionWhereInput[];
    OR?: Prisma.ContentRevisionWhereInput[];
    NOT?: Prisma.ContentRevisionWhereInput | Prisma.ContentRevisionWhereInput[];
    nodeId?: Prisma.StringFilter<"ContentRevision"> | string;
    courseId?: Prisma.StringFilter<"ContentRevision"> | string;
    revisionNo?: Prisma.IntFilter<"ContentRevision"> | number;
    status?: Prisma.EnumRevisionStatusFilter<"ContentRevision"> | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFilter<"ContentRevision"> | $Enums.ContentKind;
    title?: Prisma.StringFilter<"ContentRevision"> | string;
    body?: Prisma.JsonNullableFilter<"ContentRevision">;
    mediaAssetId?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    estimatedMinutes?: Prisma.IntNullableFilter<"ContentRevision"> | number | null;
    createdById?: Prisma.StringFilter<"ContentRevision"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    publishedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    supersededAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    draftGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    publishedGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentRevision"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
    node?: Prisma.XOR<Prisma.ContentNodeScalarRelationFilter, Prisma.ContentNodeWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    mediaAsset?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
    attachments?: Prisma.ContentRevisionAttachmentListRelationFilter;
}, "id" | "nodeId_revisionNo" | "nodeId_draftGuard" | "nodeId_publishedGuard">;
export type ContentRevisionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    revisionNo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    contentKind?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    body?: Prisma.SortOrderInput | Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    supersededAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    draftGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    publishedGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ContentRevisionCountOrderByAggregateInput;
    _avg?: Prisma.ContentRevisionAvgOrderByAggregateInput;
    _max?: Prisma.ContentRevisionMaxOrderByAggregateInput;
    _min?: Prisma.ContentRevisionMinOrderByAggregateInput;
    _sum?: Prisma.ContentRevisionSumOrderByAggregateInput;
};
export type ContentRevisionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ContentRevisionScalarWhereWithAggregatesInput | Prisma.ContentRevisionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ContentRevisionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ContentRevisionScalarWhereWithAggregatesInput | Prisma.ContentRevisionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ContentRevision"> | string;
    nodeId?: Prisma.StringWithAggregatesFilter<"ContentRevision"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"ContentRevision"> | string;
    revisionNo?: Prisma.IntWithAggregatesFilter<"ContentRevision"> | number;
    status?: Prisma.EnumRevisionStatusWithAggregatesFilter<"ContentRevision"> | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindWithAggregatesFilter<"ContentRevision"> | $Enums.ContentKind;
    title?: Prisma.StringWithAggregatesFilter<"ContentRevision"> | string;
    body?: Prisma.JsonNullableWithAggregatesFilter<"ContentRevision">;
    mediaAssetId?: Prisma.StringNullableWithAggregatesFilter<"ContentRevision"> | string | null;
    estimatedMinutes?: Prisma.IntNullableWithAggregatesFilter<"ContentRevision"> | number | null;
    createdById?: Prisma.StringWithAggregatesFilter<"ContentRevision"> | string;
    updatedById?: Prisma.StringNullableWithAggregatesFilter<"ContentRevision"> | string | null;
    publishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentRevision"> | Date | string | null;
    publishedById?: Prisma.StringNullableWithAggregatesFilter<"ContentRevision"> | string | null;
    supersededAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentRevision"> | Date | string | null;
    draftGuard?: Prisma.BoolNullableWithAggregatesFilter<"ContentRevision"> | boolean | null;
    publishedGuard?: Prisma.BoolNullableWithAggregatesFilter<"ContentRevision"> | boolean | null;
    lockVersion?: Prisma.IntWithAggregatesFilter<"ContentRevision"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ContentRevision"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ContentRevision"> | Date | string;
};
export type ContentRevisionCreateInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    node: Prisma.ContentNodeCreateNestedOneWithoutRevisionsInput;
    course: Prisma.CourseCreateNestedOneWithoutRevisionsInput;
    mediaAsset?: Prisma.MediaAssetCreateNestedOneWithoutRevisionsInput;
    attachments?: Prisma.ContentRevisionAttachmentCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionUncheckedCreateInput = {
    id?: string;
    nodeId: string;
    courseId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    node?: Prisma.ContentNodeUpdateOneRequiredWithoutRevisionsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevisionsNestedInput;
    mediaAsset?: Prisma.MediaAssetUpdateOneWithoutRevisionsNestedInput;
    attachments?: Prisma.ContentRevisionAttachmentUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionCreateManyInput = {
    id?: string;
    nodeId: string;
    courseId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentRevisionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionListRelationFilter = {
    every?: Prisma.ContentRevisionWhereInput;
    some?: Prisma.ContentRevisionWhereInput;
    none?: Prisma.ContentRevisionWhereInput;
};
export type ContentRevisionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ContentRevisionOrderByRelevanceInput = {
    fields: Prisma.ContentRevisionOrderByRelevanceFieldEnum | Prisma.ContentRevisionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type ContentRevisionNodeIdRevisionNoCompoundUniqueInput = {
    nodeId: string;
    revisionNo: number;
};
export type ContentRevisionNodeIdDraftGuardCompoundUniqueInput = {
    nodeId: string;
    draftGuard: boolean;
};
export type ContentRevisionNodeIdPublishedGuardCompoundUniqueInput = {
    nodeId: string;
    publishedGuard: boolean;
};
export type ContentRevisionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    revisionNo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    contentKind?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    publishedById?: Prisma.SortOrder;
    supersededAt?: Prisma.SortOrder;
    draftGuard?: Prisma.SortOrder;
    publishedGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentRevisionAvgOrderByAggregateInput = {
    revisionNo?: Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type ContentRevisionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    revisionNo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    contentKind?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    publishedById?: Prisma.SortOrder;
    supersededAt?: Prisma.SortOrder;
    draftGuard?: Prisma.SortOrder;
    publishedGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentRevisionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nodeId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    revisionNo?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    contentKind?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    mediaAssetId?: Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    publishedById?: Prisma.SortOrder;
    supersededAt?: Prisma.SortOrder;
    draftGuard?: Prisma.SortOrder;
    publishedGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentRevisionSumOrderByAggregateInput = {
    revisionNo?: Prisma.SortOrder;
    estimatedMinutes?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type ContentRevisionScalarRelationFilter = {
    is?: Prisma.ContentRevisionWhereInput;
    isNot?: Prisma.ContentRevisionWhereInput;
};
export type ContentRevisionCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput> | Prisma.ContentRevisionCreateWithoutCourseInput[] | Prisma.ContentRevisionUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutCourseInput | Prisma.ContentRevisionCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.ContentRevisionCreateManyCourseInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput> | Prisma.ContentRevisionCreateWithoutCourseInput[] | Prisma.ContentRevisionUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutCourseInput | Prisma.ContentRevisionCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.ContentRevisionCreateManyCourseInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput> | Prisma.ContentRevisionCreateWithoutCourseInput[] | Prisma.ContentRevisionUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutCourseInput | Prisma.ContentRevisionCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutCourseInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.ContentRevisionCreateManyCourseInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutCourseInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutCourseInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type ContentRevisionUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput> | Prisma.ContentRevisionCreateWithoutCourseInput[] | Prisma.ContentRevisionUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutCourseInput | Prisma.ContentRevisionCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutCourseInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.ContentRevisionCreateManyCourseInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutCourseInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutCourseInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type ContentRevisionCreateNestedManyWithoutNodeInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput> | Prisma.ContentRevisionCreateWithoutNodeInput[] | Prisma.ContentRevisionUncheckedCreateWithoutNodeInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutNodeInput | Prisma.ContentRevisionCreateOrConnectWithoutNodeInput[];
    createMany?: Prisma.ContentRevisionCreateManyNodeInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUncheckedCreateNestedManyWithoutNodeInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput> | Prisma.ContentRevisionCreateWithoutNodeInput[] | Prisma.ContentRevisionUncheckedCreateWithoutNodeInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutNodeInput | Prisma.ContentRevisionCreateOrConnectWithoutNodeInput[];
    createMany?: Prisma.ContentRevisionCreateManyNodeInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUpdateManyWithoutNodeNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput> | Prisma.ContentRevisionCreateWithoutNodeInput[] | Prisma.ContentRevisionUncheckedCreateWithoutNodeInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutNodeInput | Prisma.ContentRevisionCreateOrConnectWithoutNodeInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutNodeInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutNodeInput[];
    createMany?: Prisma.ContentRevisionCreateManyNodeInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutNodeInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutNodeInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutNodeInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutNodeInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput> | Prisma.ContentRevisionCreateWithoutNodeInput[] | Prisma.ContentRevisionUncheckedCreateWithoutNodeInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutNodeInput | Prisma.ContentRevisionCreateOrConnectWithoutNodeInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutNodeInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutNodeInput[];
    createMany?: Prisma.ContentRevisionCreateManyNodeInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutNodeInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutNodeInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutNodeInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutNodeInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type EnumRevisionStatusFieldUpdateOperationsInput = {
    set?: $Enums.RevisionStatus;
};
export type EnumContentKindFieldUpdateOperationsInput = {
    set?: $Enums.ContentKind;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type ContentRevisionCreateNestedOneWithoutAttachmentsInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutAttachmentsInput;
    connect?: Prisma.ContentRevisionWhereUniqueInput;
};
export type ContentRevisionUpdateOneRequiredWithoutAttachmentsNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutAttachmentsInput;
    upsert?: Prisma.ContentRevisionUpsertWithoutAttachmentsInput;
    connect?: Prisma.ContentRevisionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentRevisionUpdateToOneWithWhereWithoutAttachmentsInput, Prisma.ContentRevisionUpdateWithoutAttachmentsInput>, Prisma.ContentRevisionUncheckedUpdateWithoutAttachmentsInput>;
};
export type ContentRevisionCreateNestedManyWithoutMediaAssetInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionCreateManyMediaAssetInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUncheckedCreateNestedManyWithoutMediaAssetInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionCreateManyMediaAssetInputEnvelope;
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
};
export type ContentRevisionUpdateManyWithoutMediaAssetNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionCreateManyMediaAssetInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutMediaAssetInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutMediaAssetInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutMediaAssetInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type ContentRevisionUncheckedUpdateManyWithoutMediaAssetNestedInput = {
    create?: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput> | Prisma.ContentRevisionCreateWithoutMediaAssetInput[] | Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput[];
    connectOrCreate?: Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput | Prisma.ContentRevisionCreateOrConnectWithoutMediaAssetInput[];
    upsert?: Prisma.ContentRevisionUpsertWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionUpsertWithWhereUniqueWithoutMediaAssetInput[];
    createMany?: Prisma.ContentRevisionCreateManyMediaAssetInputEnvelope;
    set?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    disconnect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    delete?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    connect?: Prisma.ContentRevisionWhereUniqueInput | Prisma.ContentRevisionWhereUniqueInput[];
    update?: Prisma.ContentRevisionUpdateWithWhereUniqueWithoutMediaAssetInput | Prisma.ContentRevisionUpdateWithWhereUniqueWithoutMediaAssetInput[];
    updateMany?: Prisma.ContentRevisionUpdateManyWithWhereWithoutMediaAssetInput | Prisma.ContentRevisionUpdateManyWithWhereWithoutMediaAssetInput[];
    deleteMany?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
};
export type ContentRevisionCreateWithoutCourseInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    node: Prisma.ContentNodeCreateNestedOneWithoutRevisionsInput;
    mediaAsset?: Prisma.MediaAssetCreateNestedOneWithoutRevisionsInput;
    attachments?: Prisma.ContentRevisionAttachmentCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionUncheckedCreateWithoutCourseInput = {
    id?: string;
    nodeId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionCreateOrConnectWithoutCourseInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput>;
};
export type ContentRevisionCreateManyCourseInputEnvelope = {
    data: Prisma.ContentRevisionCreateManyCourseInput | Prisma.ContentRevisionCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type ContentRevisionUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutCourseInput, Prisma.ContentRevisionUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutCourseInput, Prisma.ContentRevisionUncheckedCreateWithoutCourseInput>;
};
export type ContentRevisionUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutCourseInput, Prisma.ContentRevisionUncheckedUpdateWithoutCourseInput>;
};
export type ContentRevisionUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.ContentRevisionScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateManyMutationInput, Prisma.ContentRevisionUncheckedUpdateManyWithoutCourseInput>;
};
export type ContentRevisionScalarWhereInput = {
    AND?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
    OR?: Prisma.ContentRevisionScalarWhereInput[];
    NOT?: Prisma.ContentRevisionScalarWhereInput | Prisma.ContentRevisionScalarWhereInput[];
    id?: Prisma.StringFilter<"ContentRevision"> | string;
    nodeId?: Prisma.StringFilter<"ContentRevision"> | string;
    courseId?: Prisma.StringFilter<"ContentRevision"> | string;
    revisionNo?: Prisma.IntFilter<"ContentRevision"> | number;
    status?: Prisma.EnumRevisionStatusFilter<"ContentRevision"> | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFilter<"ContentRevision"> | $Enums.ContentKind;
    title?: Prisma.StringFilter<"ContentRevision"> | string;
    body?: Prisma.JsonNullableFilter<"ContentRevision">;
    mediaAssetId?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    estimatedMinutes?: Prisma.IntNullableFilter<"ContentRevision"> | number | null;
    createdById?: Prisma.StringFilter<"ContentRevision"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    publishedById?: Prisma.StringNullableFilter<"ContentRevision"> | string | null;
    supersededAt?: Prisma.DateTimeNullableFilter<"ContentRevision"> | Date | string | null;
    draftGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    publishedGuard?: Prisma.BoolNullableFilter<"ContentRevision"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentRevision"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentRevision"> | Date | string;
};
export type ContentRevisionCreateWithoutNodeInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutRevisionsInput;
    mediaAsset?: Prisma.MediaAssetCreateNestedOneWithoutRevisionsInput;
    attachments?: Prisma.ContentRevisionAttachmentCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionUncheckedCreateWithoutNodeInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionCreateOrConnectWithoutNodeInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput>;
};
export type ContentRevisionCreateManyNodeInputEnvelope = {
    data: Prisma.ContentRevisionCreateManyNodeInput | Prisma.ContentRevisionCreateManyNodeInput[];
    skipDuplicates?: boolean;
};
export type ContentRevisionUpsertWithWhereUniqueWithoutNodeInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutNodeInput, Prisma.ContentRevisionUncheckedUpdateWithoutNodeInput>;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutNodeInput, Prisma.ContentRevisionUncheckedCreateWithoutNodeInput>;
};
export type ContentRevisionUpdateWithWhereUniqueWithoutNodeInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutNodeInput, Prisma.ContentRevisionUncheckedUpdateWithoutNodeInput>;
};
export type ContentRevisionUpdateManyWithWhereWithoutNodeInput = {
    where: Prisma.ContentRevisionScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateManyMutationInput, Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeInput>;
};
export type ContentRevisionCreateWithoutAttachmentsInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    node: Prisma.ContentNodeCreateNestedOneWithoutRevisionsInput;
    course: Prisma.CourseCreateNestedOneWithoutRevisionsInput;
    mediaAsset?: Prisma.MediaAssetCreateNestedOneWithoutRevisionsInput;
};
export type ContentRevisionUncheckedCreateWithoutAttachmentsInput = {
    id?: string;
    nodeId: string;
    courseId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentRevisionCreateOrConnectWithoutAttachmentsInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedCreateWithoutAttachmentsInput>;
};
export type ContentRevisionUpsertWithoutAttachmentsInput = {
    update: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedUpdateWithoutAttachmentsInput>;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedCreateWithoutAttachmentsInput>;
    where?: Prisma.ContentRevisionWhereInput;
};
export type ContentRevisionUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: Prisma.ContentRevisionWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutAttachmentsInput, Prisma.ContentRevisionUncheckedUpdateWithoutAttachmentsInput>;
};
export type ContentRevisionUpdateWithoutAttachmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    node?: Prisma.ContentNodeUpdateOneRequiredWithoutRevisionsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevisionsNestedInput;
    mediaAsset?: Prisma.MediaAssetUpdateOneWithoutRevisionsNestedInput;
};
export type ContentRevisionUncheckedUpdateWithoutAttachmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionCreateWithoutMediaAssetInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    node: Prisma.ContentNodeCreateNestedOneWithoutRevisionsInput;
    course: Prisma.CourseCreateNestedOneWithoutRevisionsInput;
    attachments?: Prisma.ContentRevisionAttachmentCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionUncheckedCreateWithoutMediaAssetInput = {
    id?: string;
    nodeId: string;
    courseId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedCreateNestedManyWithoutRevisionInput;
};
export type ContentRevisionCreateOrConnectWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput>;
};
export type ContentRevisionCreateManyMediaAssetInputEnvelope = {
    data: Prisma.ContentRevisionCreateManyMediaAssetInput | Prisma.ContentRevisionCreateManyMediaAssetInput[];
    skipDuplicates?: boolean;
};
export type ContentRevisionUpsertWithWhereUniqueWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedUpdateWithoutMediaAssetInput>;
    create: Prisma.XOR<Prisma.ContentRevisionCreateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedCreateWithoutMediaAssetInput>;
};
export type ContentRevisionUpdateWithWhereUniqueWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateWithoutMediaAssetInput, Prisma.ContentRevisionUncheckedUpdateWithoutMediaAssetInput>;
};
export type ContentRevisionUpdateManyWithWhereWithoutMediaAssetInput = {
    where: Prisma.ContentRevisionScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentRevisionUpdateManyMutationInput, Prisma.ContentRevisionUncheckedUpdateManyWithoutMediaAssetInput>;
};
export type ContentRevisionCreateManyCourseInput = {
    id?: string;
    nodeId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentRevisionUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    node?: Prisma.ContentNodeUpdateOneRequiredWithoutRevisionsNestedInput;
    mediaAsset?: Prisma.MediaAssetUpdateOneWithoutRevisionsNestedInput;
    attachments?: Prisma.ContentRevisionAttachmentUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionCreateManyNodeInput = {
    id?: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: string | null;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentRevisionUpdateWithoutNodeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevisionsNestedInput;
    mediaAsset?: Prisma.MediaAssetUpdateOneWithoutRevisionsNestedInput;
    attachments?: Prisma.ContentRevisionAttachmentUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateWithoutNodeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateManyWithoutNodeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    mediaAssetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentRevisionCreateManyMediaAssetInput = {
    id?: string;
    nodeId: string;
    courseId: string;
    revisionNo?: number;
    status?: $Enums.RevisionStatus;
    contentKind: $Enums.ContentKind;
    title: string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: number | null;
    createdById: string;
    updatedById?: string | null;
    publishedAt?: Date | string | null;
    publishedById?: string | null;
    supersededAt?: Date | string | null;
    draftGuard?: boolean | null;
    publishedGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentRevisionUpdateWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    node?: Prisma.ContentNodeUpdateOneRequiredWithoutRevisionsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutRevisionsNestedInput;
    attachments?: Prisma.ContentRevisionAttachmentUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attachments?: Prisma.ContentRevisionAttachmentUncheckedUpdateManyWithoutRevisionNestedInput;
};
export type ContentRevisionUncheckedUpdateManyWithoutMediaAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    revisionNo?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumRevisionStatusFieldUpdateOperationsInput | $Enums.RevisionStatus;
    contentKind?: Prisma.EnumContentKindFieldUpdateOperationsInput | $Enums.ContentKind;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    estimatedMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    publishedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    supersededAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    draftGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    publishedGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type ContentRevisionCountOutputType
 */
export type ContentRevisionCountOutputType = {
    attachments: number;
};
export type ContentRevisionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attachments?: boolean | ContentRevisionCountOutputTypeCountAttachmentsArgs;
};
/**
 * ContentRevisionCountOutputType without action
 */
export type ContentRevisionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevisionCountOutputType
     */
    select?: Prisma.ContentRevisionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ContentRevisionCountOutputType without action
 */
export type ContentRevisionCountOutputTypeCountAttachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentRevisionAttachmentWhereInput;
};
export type ContentRevisionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nodeId?: boolean;
    courseId?: boolean;
    revisionNo?: boolean;
    status?: boolean;
    contentKind?: boolean;
    title?: boolean;
    body?: boolean;
    mediaAssetId?: boolean;
    estimatedMinutes?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    publishedAt?: boolean;
    publishedById?: boolean;
    supersededAt?: boolean;
    draftGuard?: boolean;
    publishedGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    node?: boolean | Prisma.ContentNodeDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    mediaAsset?: boolean | Prisma.ContentRevision$mediaAssetArgs<ExtArgs>;
    attachments?: boolean | Prisma.ContentRevision$attachmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.ContentRevisionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["contentRevision"]>;
export type ContentRevisionSelectScalar = {
    id?: boolean;
    nodeId?: boolean;
    courseId?: boolean;
    revisionNo?: boolean;
    status?: boolean;
    contentKind?: boolean;
    title?: boolean;
    body?: boolean;
    mediaAssetId?: boolean;
    estimatedMinutes?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    publishedAt?: boolean;
    publishedById?: boolean;
    supersededAt?: boolean;
    draftGuard?: boolean;
    publishedGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ContentRevisionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nodeId" | "courseId" | "revisionNo" | "status" | "contentKind" | "title" | "body" | "mediaAssetId" | "estimatedMinutes" | "createdById" | "updatedById" | "publishedAt" | "publishedById" | "supersededAt" | "draftGuard" | "publishedGuard" | "lockVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["contentRevision"]>;
export type ContentRevisionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    node?: boolean | Prisma.ContentNodeDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    mediaAsset?: boolean | Prisma.ContentRevision$mediaAssetArgs<ExtArgs>;
    attachments?: boolean | Prisma.ContentRevision$attachmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.ContentRevisionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $ContentRevisionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ContentRevision";
    objects: {
        node: Prisma.$ContentNodePayload<ExtArgs>;
        course: Prisma.$CoursePayload<ExtArgs>;
        mediaAsset: Prisma.$MediaAssetPayload<ExtArgs> | null;
        attachments: Prisma.$ContentRevisionAttachmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        nodeId: string;
        courseId: string;
        revisionNo: number;
        status: $Enums.RevisionStatus;
        contentKind: $Enums.ContentKind;
        title: string;
        /**
         * Tiptap JSON. For PDF / VIDEO / IMAGE / FILE lessons it is the optional
         * description shown under the media.
         */
        body: runtime.JsonValue | null;
        /**
         * Required for PDF / VIDEO / IMAGE / FILE, NULL for TEXT (CHECK).
         */
        mediaAssetId: string | null;
        estimatedMinutes: number | null;
        createdById: string;
        updatedById: string | null;
        publishedAt: Date | null;
        publishedById: string | null;
        supersededAt: Date | null;
        draftGuard: boolean | null;
        publishedGuard: boolean | null;
        lockVersion: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["contentRevision"]>;
    composites: {};
};
export type ContentRevisionGetPayload<S extends boolean | null | undefined | ContentRevisionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload, S>;
export type ContentRevisionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ContentRevisionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ContentRevisionCountAggregateInputType | true;
};
export interface ContentRevisionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ContentRevision'];
        meta: {
            name: 'ContentRevision';
        };
    };
    /**
     * Find zero or one ContentRevision that matches the filter.
     * @param {ContentRevisionFindUniqueArgs} args - Arguments to find a ContentRevision
     * @example
     * // Get one ContentRevision
     * const contentRevision = await prisma.contentRevision.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContentRevisionFindUniqueArgs>(args: Prisma.SelectSubset<T, ContentRevisionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ContentRevision that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContentRevisionFindUniqueOrThrowArgs} args - Arguments to find a ContentRevision
     * @example
     * // Get one ContentRevision
     * const contentRevision = await prisma.contentRevision.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContentRevisionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ContentRevisionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentRevision that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionFindFirstArgs} args - Arguments to find a ContentRevision
     * @example
     * // Get one ContentRevision
     * const contentRevision = await prisma.contentRevision.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContentRevisionFindFirstArgs>(args?: Prisma.SelectSubset<T, ContentRevisionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentRevision that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionFindFirstOrThrowArgs} args - Arguments to find a ContentRevision
     * @example
     * // Get one ContentRevision
     * const contentRevision = await prisma.contentRevision.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContentRevisionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ContentRevisionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ContentRevisions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContentRevisions
     * const contentRevisions = await prisma.contentRevision.findMany()
     *
     * // Get first 10 ContentRevisions
     * const contentRevisions = await prisma.contentRevision.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const contentRevisionWithIdOnly = await prisma.contentRevision.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ContentRevisionFindManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ContentRevision.
     * @param {ContentRevisionCreateArgs} args - Arguments to create a ContentRevision.
     * @example
     * // Create one ContentRevision
     * const ContentRevision = await prisma.contentRevision.create({
     *   data: {
     *     // ... data to create a ContentRevision
     *   }
     * })
     *
     */
    create<T extends ContentRevisionCreateArgs>(args: Prisma.SelectSubset<T, ContentRevisionCreateArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ContentRevisions.
     * @param {ContentRevisionCreateManyArgs} args - Arguments to create many ContentRevisions.
     * @example
     * // Create many ContentRevisions
     * const contentRevision = await prisma.contentRevision.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ContentRevisionCreateManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a ContentRevision.
     * @param {ContentRevisionDeleteArgs} args - Arguments to delete one ContentRevision.
     * @example
     * // Delete one ContentRevision
     * const ContentRevision = await prisma.contentRevision.delete({
     *   where: {
     *     // ... filter to delete one ContentRevision
     *   }
     * })
     *
     */
    delete<T extends ContentRevisionDeleteArgs>(args: Prisma.SelectSubset<T, ContentRevisionDeleteArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ContentRevision.
     * @param {ContentRevisionUpdateArgs} args - Arguments to update one ContentRevision.
     * @example
     * // Update one ContentRevision
     * const contentRevision = await prisma.contentRevision.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ContentRevisionUpdateArgs>(args: Prisma.SelectSubset<T, ContentRevisionUpdateArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ContentRevisions.
     * @param {ContentRevisionDeleteManyArgs} args - Arguments to filter ContentRevisions to delete.
     * @example
     * // Delete a few ContentRevisions
     * const { count } = await prisma.contentRevision.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ContentRevisionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ContentRevisionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ContentRevisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContentRevisions
     * const contentRevision = await prisma.contentRevision.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ContentRevisionUpdateManyArgs>(args: Prisma.SelectSubset<T, ContentRevisionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one ContentRevision.
     * @param {ContentRevisionUpsertArgs} args - Arguments to update or create a ContentRevision.
     * @example
     * // Update or create a ContentRevision
     * const contentRevision = await prisma.contentRevision.upsert({
     *   create: {
     *     // ... data to create a ContentRevision
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContentRevision we want to update
     *   }
     * })
     */
    upsert<T extends ContentRevisionUpsertArgs>(args: Prisma.SelectSubset<T, ContentRevisionUpsertArgs<ExtArgs>>): Prisma.Prisma__ContentRevisionClient<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ContentRevisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionCountArgs} args - Arguments to filter ContentRevisions to count.
     * @example
     * // Count the number of ContentRevisions
     * const count = await prisma.contentRevision.count({
     *   where: {
     *     // ... the filter for the ContentRevisions we want to count
     *   }
     * })
    **/
    count<T extends ContentRevisionCountArgs>(args?: Prisma.Subset<T, ContentRevisionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ContentRevisionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ContentRevision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ContentRevisionAggregateArgs>(args: Prisma.Subset<T, ContentRevisionAggregateArgs>): Prisma.PrismaPromise<GetContentRevisionAggregateType<T>>;
    /**
     * Group by ContentRevision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentRevisionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ContentRevisionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ContentRevisionGroupByArgs['orderBy'];
    } : {
        orderBy?: ContentRevisionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ContentRevisionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentRevisionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ContentRevision model
     */
    readonly fields: ContentRevisionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ContentRevision.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ContentRevisionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    node<T extends Prisma.ContentNodeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNodeDefaultArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    mediaAsset<T extends Prisma.ContentRevision$mediaAssetArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentRevision$mediaAssetArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    attachments<T extends Prisma.ContentRevision$attachmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentRevision$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentRevisionAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ContentRevision model
 */
export interface ContentRevisionFieldRefs {
    readonly id: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly nodeId: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly courseId: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly revisionNo: Prisma.FieldRef<"ContentRevision", 'Int'>;
    readonly status: Prisma.FieldRef<"ContentRevision", 'RevisionStatus'>;
    readonly contentKind: Prisma.FieldRef<"ContentRevision", 'ContentKind'>;
    readonly title: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly body: Prisma.FieldRef<"ContentRevision", 'Json'>;
    readonly mediaAssetId: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly estimatedMinutes: Prisma.FieldRef<"ContentRevision", 'Int'>;
    readonly createdById: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly updatedById: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly publishedAt: Prisma.FieldRef<"ContentRevision", 'DateTime'>;
    readonly publishedById: Prisma.FieldRef<"ContentRevision", 'String'>;
    readonly supersededAt: Prisma.FieldRef<"ContentRevision", 'DateTime'>;
    readonly draftGuard: Prisma.FieldRef<"ContentRevision", 'Boolean'>;
    readonly publishedGuard: Prisma.FieldRef<"ContentRevision", 'Boolean'>;
    readonly lockVersion: Prisma.FieldRef<"ContentRevision", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"ContentRevision", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ContentRevision", 'DateTime'>;
}
/**
 * ContentRevision findUnique
 */
export type ContentRevisionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevision to fetch.
     */
    where: Prisma.ContentRevisionWhereUniqueInput;
};
/**
 * ContentRevision findUniqueOrThrow
 */
export type ContentRevisionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevision to fetch.
     */
    where: Prisma.ContentRevisionWhereUniqueInput;
};
/**
 * ContentRevision findFirst
 */
export type ContentRevisionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevision to fetch.
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisions to fetch.
     */
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentRevisions.
     */
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisions.
     */
    distinct?: Prisma.ContentRevisionScalarFieldEnum | Prisma.ContentRevisionScalarFieldEnum[];
};
/**
 * ContentRevision findFirstOrThrow
 */
export type ContentRevisionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevision to fetch.
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisions to fetch.
     */
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentRevisions.
     */
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisions.
     */
    distinct?: Prisma.ContentRevisionScalarFieldEnum | Prisma.ContentRevisionScalarFieldEnum[];
};
/**
 * ContentRevision findMany
 */
export type ContentRevisionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter, which ContentRevisions to fetch.
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentRevisions to fetch.
     */
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ContentRevisions.
     */
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentRevisions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentRevisions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentRevisions.
     */
    distinct?: Prisma.ContentRevisionScalarFieldEnum | Prisma.ContentRevisionScalarFieldEnum[];
};
/**
 * ContentRevision create
 */
export type ContentRevisionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * The data needed to create a ContentRevision.
     */
    data: Prisma.XOR<Prisma.ContentRevisionCreateInput, Prisma.ContentRevisionUncheckedCreateInput>;
};
/**
 * ContentRevision createMany
 */
export type ContentRevisionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContentRevisions.
     */
    data: Prisma.ContentRevisionCreateManyInput | Prisma.ContentRevisionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ContentRevision update
 */
export type ContentRevisionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * The data needed to update a ContentRevision.
     */
    data: Prisma.XOR<Prisma.ContentRevisionUpdateInput, Prisma.ContentRevisionUncheckedUpdateInput>;
    /**
     * Choose, which ContentRevision to update.
     */
    where: Prisma.ContentRevisionWhereUniqueInput;
};
/**
 * ContentRevision updateMany
 */
export type ContentRevisionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ContentRevisions.
     */
    data: Prisma.XOR<Prisma.ContentRevisionUpdateManyMutationInput, Prisma.ContentRevisionUncheckedUpdateManyInput>;
    /**
     * Filter which ContentRevisions to update
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * Limit how many ContentRevisions to update.
     */
    limit?: number;
};
/**
 * ContentRevision upsert
 */
export type ContentRevisionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * The filter to search for the ContentRevision to update in case it exists.
     */
    where: Prisma.ContentRevisionWhereUniqueInput;
    /**
     * In case the ContentRevision found by the `where` argument doesn't exist, create a new ContentRevision with this data.
     */
    create: Prisma.XOR<Prisma.ContentRevisionCreateInput, Prisma.ContentRevisionUncheckedCreateInput>;
    /**
     * In case the ContentRevision was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ContentRevisionUpdateInput, Prisma.ContentRevisionUncheckedUpdateInput>;
};
/**
 * ContentRevision delete
 */
export type ContentRevisionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
    /**
     * Filter which ContentRevision to delete.
     */
    where: Prisma.ContentRevisionWhereUniqueInput;
};
/**
 * ContentRevision deleteMany
 */
export type ContentRevisionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentRevisions to delete
     */
    where?: Prisma.ContentRevisionWhereInput;
    /**
     * Limit how many ContentRevisions to delete.
     */
    limit?: number;
};
/**
 * ContentRevision.mediaAsset
 */
export type ContentRevision$mediaAssetArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    where?: Prisma.MediaAssetWhereInput;
};
/**
 * ContentRevision.attachments
 */
export type ContentRevision$attachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.ContentRevisionAttachmentWhereInput;
    orderBy?: Prisma.ContentRevisionAttachmentOrderByWithRelationInput | Prisma.ContentRevisionAttachmentOrderByWithRelationInput[];
    cursor?: Prisma.ContentRevisionAttachmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentRevisionAttachmentScalarFieldEnum | Prisma.ContentRevisionAttachmentScalarFieldEnum[];
};
/**
 * ContentRevision without action
 */
export type ContentRevisionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentRevision
     */
    select?: Prisma.ContentRevisionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentRevision
     */
    omit?: Prisma.ContentRevisionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentRevisionInclude<ExtArgs> | null;
};
