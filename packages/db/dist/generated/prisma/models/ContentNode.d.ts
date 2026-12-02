import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model ContentNode
 * The whole course outline in one table (spec §4).
 * CHAPTER    → root only
 * SECTION    → under CHAPTER
 * SUBSECTION → under SECTION
 * LESSON/QUIZ → under CHAPTER, SECTION or SUBSECTION (never root, never a leaf parent)
 * Levels strictly descend, so a cycle is impossible.
 */
export type ContentNodeModel = runtime.Types.Result.DefaultSelection<Prisma.$ContentNodePayload>;
export type AggregateContentNode = {
    _count: ContentNodeCountAggregateOutputType | null;
    _avg: ContentNodeAvgAggregateOutputType | null;
    _sum: ContentNodeSumAggregateOutputType | null;
    _min: ContentNodeMinAggregateOutputType | null;
    _max: ContentNodeMaxAggregateOutputType | null;
};
export type ContentNodeAvgAggregateOutputType = {
    depth: number | null;
    lockVersion: number | null;
};
export type ContentNodeSumAggregateOutputType = {
    depth: number | null;
    lockVersion: number | null;
};
export type ContentNodeMinAggregateOutputType = {
    id: string | null;
    courseId: string | null;
    parentId: string | null;
    nodeType: $Enums.NodeType | null;
    depth: number | null;
    siblingScope: string | null;
    sortKey: string | null;
    title: string | null;
    status: $Enums.NodeStatus | null;
    isFreePreview: boolean | null;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string | null;
    updatedById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteBatchId: string | null;
    aliveGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ContentNodeMaxAggregateOutputType = {
    id: string | null;
    courseId: string | null;
    parentId: string | null;
    nodeType: $Enums.NodeType | null;
    depth: number | null;
    siblingScope: string | null;
    sortKey: string | null;
    title: string | null;
    status: $Enums.NodeStatus | null;
    isFreePreview: boolean | null;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string | null;
    updatedById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteBatchId: string | null;
    aliveGuard: boolean | null;
    lockVersion: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ContentNodeCountAggregateOutputType = {
    id: number;
    courseId: number;
    parentId: number;
    nodeType: number;
    depth: number;
    siblingScope: number;
    sortKey: number;
    title: number;
    status: number;
    isFreePreview: number;
    publishedAt: number;
    firstPublishedAt: number;
    createdById: number;
    updatedById: number;
    deletedAt: number;
    deletedById: number;
    deleteBatchId: number;
    aliveGuard: number;
    lockVersion: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ContentNodeAvgAggregateInputType = {
    depth?: true;
    lockVersion?: true;
};
export type ContentNodeSumAggregateInputType = {
    depth?: true;
    lockVersion?: true;
};
export type ContentNodeMinAggregateInputType = {
    id?: true;
    courseId?: true;
    parentId?: true;
    nodeType?: true;
    depth?: true;
    siblingScope?: true;
    sortKey?: true;
    title?: true;
    status?: true;
    isFreePreview?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    updatedById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteBatchId?: true;
    aliveGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ContentNodeMaxAggregateInputType = {
    id?: true;
    courseId?: true;
    parentId?: true;
    nodeType?: true;
    depth?: true;
    siblingScope?: true;
    sortKey?: true;
    title?: true;
    status?: true;
    isFreePreview?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    updatedById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteBatchId?: true;
    aliveGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ContentNodeCountAggregateInputType = {
    id?: true;
    courseId?: true;
    parentId?: true;
    nodeType?: true;
    depth?: true;
    siblingScope?: true;
    sortKey?: true;
    title?: true;
    status?: true;
    isFreePreview?: true;
    publishedAt?: true;
    firstPublishedAt?: true;
    createdById?: true;
    updatedById?: true;
    deletedAt?: true;
    deletedById?: true;
    deleteBatchId?: true;
    aliveGuard?: true;
    lockVersion?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ContentNodeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentNode to aggregate.
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentNodes to fetch.
     */
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentNodes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentNodes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ContentNodes
    **/
    _count?: true | ContentNodeCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ContentNodeAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ContentNodeSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ContentNodeMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ContentNodeMaxAggregateInputType;
};
export type GetContentNodeAggregateType<T extends ContentNodeAggregateArgs> = {
    [P in keyof T & keyof AggregateContentNode]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateContentNode[P]> : Prisma.GetScalarType<T[P], AggregateContentNode[P]>;
};
export type ContentNodeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentNodeWhereInput;
    orderBy?: Prisma.ContentNodeOrderByWithAggregationInput | Prisma.ContentNodeOrderByWithAggregationInput[];
    by: Prisma.ContentNodeScalarFieldEnum[] | Prisma.ContentNodeScalarFieldEnum;
    having?: Prisma.ContentNodeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ContentNodeCountAggregateInputType | true;
    _avg?: ContentNodeAvgAggregateInputType;
    _sum?: ContentNodeSumAggregateInputType;
    _min?: ContentNodeMinAggregateInputType;
    _max?: ContentNodeMaxAggregateInputType;
};
export type ContentNodeGroupByOutputType = {
    id: string;
    courseId: string;
    parentId: string | null;
    nodeType: $Enums.NodeType;
    depth: number;
    siblingScope: string;
    sortKey: string;
    title: string;
    status: $Enums.NodeStatus;
    isFreePreview: boolean;
    publishedAt: Date | null;
    firstPublishedAt: Date | null;
    createdById: string;
    updatedById: string | null;
    deletedAt: Date | null;
    deletedById: string | null;
    deleteBatchId: string | null;
    aliveGuard: boolean | null;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
    _count: ContentNodeCountAggregateOutputType | null;
    _avg: ContentNodeAvgAggregateOutputType | null;
    _sum: ContentNodeSumAggregateOutputType | null;
    _min: ContentNodeMinAggregateOutputType | null;
    _max: ContentNodeMaxAggregateOutputType | null;
};
export type GetContentNodeGroupByPayload<T extends ContentNodeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ContentNodeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ContentNodeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ContentNodeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ContentNodeGroupByOutputType[P]>;
}>>;
export type ContentNodeWhereInput = {
    AND?: Prisma.ContentNodeWhereInput | Prisma.ContentNodeWhereInput[];
    OR?: Prisma.ContentNodeWhereInput[];
    NOT?: Prisma.ContentNodeWhereInput | Prisma.ContentNodeWhereInput[];
    id?: Prisma.StringFilter<"ContentNode"> | string;
    courseId?: Prisma.StringFilter<"ContentNode"> | string;
    parentId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    nodeType?: Prisma.EnumNodeTypeFilter<"ContentNode"> | $Enums.NodeType;
    depth?: Prisma.IntFilter<"ContentNode"> | number;
    siblingScope?: Prisma.StringFilter<"ContentNode"> | string;
    sortKey?: Prisma.StringFilter<"ContentNode"> | string;
    title?: Prisma.StringFilter<"ContentNode"> | string;
    status?: Prisma.EnumNodeStatusFilter<"ContentNode"> | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFilter<"ContentNode"> | boolean;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    createdById?: Prisma.StringFilter<"ContentNode"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deleteBatchId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"ContentNode"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentNode"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    parent?: Prisma.XOR<Prisma.ContentNodeNullableScalarRelationFilter, Prisma.ContentNodeWhereInput> | null;
    children?: Prisma.ContentNodeListRelationFilter;
    revisions?: Prisma.ContentRevisionListRelationFilter;
    quiz?: Prisma.XOR<Prisma.QuizNullableScalarRelationFilter, Prisma.QuizWhereInput> | null;
    progress?: Prisma.LessonProgressListRelationFilter;
    lastAccessedBy?: Prisma.EnrollmentListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
};
export type ContentNodeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    parentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    nodeType?: Prisma.SortOrder;
    depth?: Prisma.SortOrder;
    siblingScope?: Prisma.SortOrder;
    sortKey?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    isFreePreview?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deleteBatchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    course?: Prisma.CourseOrderByWithRelationInput;
    parent?: Prisma.ContentNodeOrderByWithRelationInput;
    children?: Prisma.ContentNodeOrderByRelationAggregateInput;
    revisions?: Prisma.ContentRevisionOrderByRelationAggregateInput;
    quiz?: Prisma.QuizOrderByWithRelationInput;
    progress?: Prisma.LessonProgressOrderByRelationAggregateInput;
    lastAccessedBy?: Prisma.EnrollmentOrderByRelationAggregateInput;
    restoreRequests?: Prisma.NodeRestoreRequestOrderByRelationAggregateInput;
    _relevance?: Prisma.ContentNodeOrderByRelevanceInput;
};
export type ContentNodeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    id_courseId?: Prisma.ContentNodeIdCourseIdCompoundUniqueInput;
    siblingScope_sortKey_aliveGuard?: Prisma.ContentNodeSiblingScopeSortKeyAliveGuardCompoundUniqueInput;
    AND?: Prisma.ContentNodeWhereInput | Prisma.ContentNodeWhereInput[];
    OR?: Prisma.ContentNodeWhereInput[];
    NOT?: Prisma.ContentNodeWhereInput | Prisma.ContentNodeWhereInput[];
    courseId?: Prisma.StringFilter<"ContentNode"> | string;
    parentId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    nodeType?: Prisma.EnumNodeTypeFilter<"ContentNode"> | $Enums.NodeType;
    depth?: Prisma.IntFilter<"ContentNode"> | number;
    siblingScope?: Prisma.StringFilter<"ContentNode"> | string;
    sortKey?: Prisma.StringFilter<"ContentNode"> | string;
    title?: Prisma.StringFilter<"ContentNode"> | string;
    status?: Prisma.EnumNodeStatusFilter<"ContentNode"> | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFilter<"ContentNode"> | boolean;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    createdById?: Prisma.StringFilter<"ContentNode"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deleteBatchId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"ContentNode"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentNode"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    parent?: Prisma.XOR<Prisma.ContentNodeNullableScalarRelationFilter, Prisma.ContentNodeWhereInput> | null;
    children?: Prisma.ContentNodeListRelationFilter;
    revisions?: Prisma.ContentRevisionListRelationFilter;
    quiz?: Prisma.XOR<Prisma.QuizNullableScalarRelationFilter, Prisma.QuizWhereInput> | null;
    progress?: Prisma.LessonProgressListRelationFilter;
    lastAccessedBy?: Prisma.EnrollmentListRelationFilter;
    restoreRequests?: Prisma.NodeRestoreRequestListRelationFilter;
}, "id" | "id_courseId" | "siblingScope_sortKey_aliveGuard">;
export type ContentNodeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    parentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    nodeType?: Prisma.SortOrder;
    depth?: Prisma.SortOrder;
    siblingScope?: Prisma.SortOrder;
    sortKey?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    isFreePreview?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    deleteBatchId?: Prisma.SortOrderInput | Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ContentNodeCountOrderByAggregateInput;
    _avg?: Prisma.ContentNodeAvgOrderByAggregateInput;
    _max?: Prisma.ContentNodeMaxOrderByAggregateInput;
    _min?: Prisma.ContentNodeMinOrderByAggregateInput;
    _sum?: Prisma.ContentNodeSumOrderByAggregateInput;
};
export type ContentNodeScalarWhereWithAggregatesInput = {
    AND?: Prisma.ContentNodeScalarWhereWithAggregatesInput | Prisma.ContentNodeScalarWhereWithAggregatesInput[];
    OR?: Prisma.ContentNodeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ContentNodeScalarWhereWithAggregatesInput | Prisma.ContentNodeScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    parentId?: Prisma.StringNullableWithAggregatesFilter<"ContentNode"> | string | null;
    nodeType?: Prisma.EnumNodeTypeWithAggregatesFilter<"ContentNode"> | $Enums.NodeType;
    depth?: Prisma.IntWithAggregatesFilter<"ContentNode"> | number;
    siblingScope?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    sortKey?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    title?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    status?: Prisma.EnumNodeStatusWithAggregatesFilter<"ContentNode"> | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolWithAggregatesFilter<"ContentNode"> | boolean;
    publishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentNode"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentNode"> | Date | string | null;
    createdById?: Prisma.StringWithAggregatesFilter<"ContentNode"> | string;
    updatedById?: Prisma.StringNullableWithAggregatesFilter<"ContentNode"> | string | null;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ContentNode"> | Date | string | null;
    deletedById?: Prisma.StringNullableWithAggregatesFilter<"ContentNode"> | string | null;
    deleteBatchId?: Prisma.StringNullableWithAggregatesFilter<"ContentNode"> | string | null;
    aliveGuard?: Prisma.BoolNullableWithAggregatesFilter<"ContentNode"> | boolean | null;
    lockVersion?: Prisma.IntWithAggregatesFilter<"ContentNode"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ContentNode"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ContentNode"> | Date | string;
};
export type ContentNodeCreateInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeCreateManyInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentNodeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentNodeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentNodeListRelationFilter = {
    every?: Prisma.ContentNodeWhereInput;
    some?: Prisma.ContentNodeWhereInput;
    none?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ContentNodeNullableScalarRelationFilter = {
    is?: Prisma.ContentNodeWhereInput | null;
    isNot?: Prisma.ContentNodeWhereInput | null;
};
export type ContentNodeOrderByRelevanceInput = {
    fields: Prisma.ContentNodeOrderByRelevanceFieldEnum | Prisma.ContentNodeOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type ContentNodeIdCourseIdCompoundUniqueInput = {
    id: string;
    courseId: string;
};
export type ContentNodeSiblingScopeSortKeyAliveGuardCompoundUniqueInput = {
    siblingScope: string;
    sortKey: string;
    aliveGuard: boolean;
};
export type ContentNodeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    parentId?: Prisma.SortOrder;
    nodeType?: Prisma.SortOrder;
    depth?: Prisma.SortOrder;
    siblingScope?: Prisma.SortOrder;
    sortKey?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    isFreePreview?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteBatchId?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentNodeAvgOrderByAggregateInput = {
    depth?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type ContentNodeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    parentId?: Prisma.SortOrder;
    nodeType?: Prisma.SortOrder;
    depth?: Prisma.SortOrder;
    siblingScope?: Prisma.SortOrder;
    sortKey?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    isFreePreview?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteBatchId?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentNodeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    parentId?: Prisma.SortOrder;
    nodeType?: Prisma.SortOrder;
    depth?: Prisma.SortOrder;
    siblingScope?: Prisma.SortOrder;
    sortKey?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    isFreePreview?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    firstPublishedAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedById?: Prisma.SortOrder;
    deleteBatchId?: Prisma.SortOrder;
    aliveGuard?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ContentNodeSumOrderByAggregateInput = {
    depth?: Prisma.SortOrder;
    lockVersion?: Prisma.SortOrder;
};
export type ContentNodeScalarRelationFilter = {
    is?: Prisma.ContentNodeWhereInput;
    isNot?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput> | Prisma.ContentNodeCreateWithoutCourseInput[] | Prisma.ContentNodeUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutCourseInput | Prisma.ContentNodeCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.ContentNodeCreateManyCourseInputEnvelope;
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
};
export type ContentNodeUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput> | Prisma.ContentNodeCreateWithoutCourseInput[] | Prisma.ContentNodeUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutCourseInput | Prisma.ContentNodeCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.ContentNodeCreateManyCourseInputEnvelope;
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
};
export type ContentNodeUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput> | Prisma.ContentNodeCreateWithoutCourseInput[] | Prisma.ContentNodeUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutCourseInput | Prisma.ContentNodeCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.ContentNodeUpsertWithWhereUniqueWithoutCourseInput | Prisma.ContentNodeUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.ContentNodeCreateManyCourseInputEnvelope;
    set?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    disconnect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    delete?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    update?: Prisma.ContentNodeUpdateWithWhereUniqueWithoutCourseInput | Prisma.ContentNodeUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.ContentNodeUpdateManyWithWhereWithoutCourseInput | Prisma.ContentNodeUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
};
export type ContentNodeUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput> | Prisma.ContentNodeCreateWithoutCourseInput[] | Prisma.ContentNodeUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutCourseInput | Prisma.ContentNodeCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.ContentNodeUpsertWithWhereUniqueWithoutCourseInput | Prisma.ContentNodeUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.ContentNodeCreateManyCourseInputEnvelope;
    set?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    disconnect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    delete?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    update?: Prisma.ContentNodeUpdateWithWhereUniqueWithoutCourseInput | Prisma.ContentNodeUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.ContentNodeUpdateManyWithWhereWithoutCourseInput | Prisma.ContentNodeUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
};
export type ContentNodeCreateNestedOneWithoutChildrenInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutChildrenInput, Prisma.ContentNodeUncheckedCreateWithoutChildrenInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutChildrenInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeCreateNestedManyWithoutParentInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput> | Prisma.ContentNodeCreateWithoutParentInput[] | Prisma.ContentNodeUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutParentInput | Prisma.ContentNodeCreateOrConnectWithoutParentInput[];
    createMany?: Prisma.ContentNodeCreateManyParentInputEnvelope;
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
};
export type ContentNodeUncheckedCreateNestedManyWithoutParentInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput> | Prisma.ContentNodeCreateWithoutParentInput[] | Prisma.ContentNodeUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutParentInput | Prisma.ContentNodeCreateOrConnectWithoutParentInput[];
    createMany?: Prisma.ContentNodeCreateManyParentInputEnvelope;
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
};
export type EnumNodeTypeFieldUpdateOperationsInput = {
    set?: $Enums.NodeType;
};
export type EnumNodeStatusFieldUpdateOperationsInput = {
    set?: $Enums.NodeStatus;
};
export type ContentNodeUpdateOneWithoutChildrenNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutChildrenInput, Prisma.ContentNodeUncheckedCreateWithoutChildrenInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutChildrenInput;
    upsert?: Prisma.ContentNodeUpsertWithoutChildrenInput;
    disconnect?: Prisma.ContentNodeWhereInput | boolean;
    delete?: Prisma.ContentNodeWhereInput | boolean;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutChildrenInput, Prisma.ContentNodeUpdateWithoutChildrenInput>, Prisma.ContentNodeUncheckedUpdateWithoutChildrenInput>;
};
export type ContentNodeUpdateManyWithoutParentNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput> | Prisma.ContentNodeCreateWithoutParentInput[] | Prisma.ContentNodeUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutParentInput | Prisma.ContentNodeCreateOrConnectWithoutParentInput[];
    upsert?: Prisma.ContentNodeUpsertWithWhereUniqueWithoutParentInput | Prisma.ContentNodeUpsertWithWhereUniqueWithoutParentInput[];
    createMany?: Prisma.ContentNodeCreateManyParentInputEnvelope;
    set?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    disconnect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    delete?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    update?: Prisma.ContentNodeUpdateWithWhereUniqueWithoutParentInput | Prisma.ContentNodeUpdateWithWhereUniqueWithoutParentInput[];
    updateMany?: Prisma.ContentNodeUpdateManyWithWhereWithoutParentInput | Prisma.ContentNodeUpdateManyWithWhereWithoutParentInput[];
    deleteMany?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
};
export type ContentNodeUncheckedUpdateManyWithoutParentNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput> | Prisma.ContentNodeCreateWithoutParentInput[] | Prisma.ContentNodeUncheckedCreateWithoutParentInput[];
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutParentInput | Prisma.ContentNodeCreateOrConnectWithoutParentInput[];
    upsert?: Prisma.ContentNodeUpsertWithWhereUniqueWithoutParentInput | Prisma.ContentNodeUpsertWithWhereUniqueWithoutParentInput[];
    createMany?: Prisma.ContentNodeCreateManyParentInputEnvelope;
    set?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    disconnect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    delete?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    connect?: Prisma.ContentNodeWhereUniqueInput | Prisma.ContentNodeWhereUniqueInput[];
    update?: Prisma.ContentNodeUpdateWithWhereUniqueWithoutParentInput | Prisma.ContentNodeUpdateWithWhereUniqueWithoutParentInput[];
    updateMany?: Prisma.ContentNodeUpdateManyWithWhereWithoutParentInput | Prisma.ContentNodeUpdateManyWithWhereWithoutParentInput[];
    deleteMany?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
};
export type ContentNodeCreateNestedOneWithoutRevisionsInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutRevisionsInput, Prisma.ContentNodeUncheckedCreateWithoutRevisionsInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutRevisionsInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeUpdateOneRequiredWithoutRevisionsNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutRevisionsInput, Prisma.ContentNodeUncheckedCreateWithoutRevisionsInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutRevisionsInput;
    upsert?: Prisma.ContentNodeUpsertWithoutRevisionsInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutRevisionsInput, Prisma.ContentNodeUpdateWithoutRevisionsInput>, Prisma.ContentNodeUncheckedUpdateWithoutRevisionsInput>;
};
export type ContentNodeCreateNestedOneWithoutQuizInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutQuizInput, Prisma.ContentNodeUncheckedCreateWithoutQuizInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutQuizInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeUpdateOneRequiredWithoutQuizNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutQuizInput, Prisma.ContentNodeUncheckedCreateWithoutQuizInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutQuizInput;
    upsert?: Prisma.ContentNodeUpsertWithoutQuizInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutQuizInput, Prisma.ContentNodeUpdateWithoutQuizInput>, Prisma.ContentNodeUncheckedUpdateWithoutQuizInput>;
};
export type ContentNodeCreateNestedOneWithoutLastAccessedByInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedCreateWithoutLastAccessedByInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutLastAccessedByInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeUpdateOneWithoutLastAccessedByNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedCreateWithoutLastAccessedByInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutLastAccessedByInput;
    upsert?: Prisma.ContentNodeUpsertWithoutLastAccessedByInput;
    disconnect?: Prisma.ContentNodeWhereInput | boolean;
    delete?: Prisma.ContentNodeWhereInput | boolean;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutLastAccessedByInput, Prisma.ContentNodeUpdateWithoutLastAccessedByInput>, Prisma.ContentNodeUncheckedUpdateWithoutLastAccessedByInput>;
};
export type ContentNodeCreateNestedOneWithoutProgressInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutProgressInput, Prisma.ContentNodeUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutProgressInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeUpdateOneRequiredWithoutProgressNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutProgressInput, Prisma.ContentNodeUncheckedCreateWithoutProgressInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutProgressInput;
    upsert?: Prisma.ContentNodeUpsertWithoutProgressInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutProgressInput, Prisma.ContentNodeUpdateWithoutProgressInput>, Prisma.ContentNodeUncheckedUpdateWithoutProgressInput>;
};
export type ContentNodeCreateNestedOneWithoutRestoreRequestsInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutRestoreRequestsInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
};
export type ContentNodeUpdateOneRequiredWithoutRestoreRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.ContentNodeCreateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedCreateWithoutRestoreRequestsInput>;
    connectOrCreate?: Prisma.ContentNodeCreateOrConnectWithoutRestoreRequestsInput;
    upsert?: Prisma.ContentNodeUpsertWithoutRestoreRequestsInput;
    connect?: Prisma.ContentNodeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ContentNodeUpdateToOneWithWhereWithoutRestoreRequestsInput, Prisma.ContentNodeUpdateWithoutRestoreRequestsInput>, Prisma.ContentNodeUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type ContentNodeCreateWithoutCourseInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutCourseInput = {
    id?: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutCourseInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput>;
};
export type ContentNodeCreateManyCourseInputEnvelope = {
    data: Prisma.ContentNodeCreateManyCourseInput | Prisma.ContentNodeCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type ContentNodeUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutCourseInput, Prisma.ContentNodeUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutCourseInput, Prisma.ContentNodeUncheckedCreateWithoutCourseInput>;
};
export type ContentNodeUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutCourseInput, Prisma.ContentNodeUncheckedUpdateWithoutCourseInput>;
};
export type ContentNodeUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.ContentNodeScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateManyMutationInput, Prisma.ContentNodeUncheckedUpdateManyWithoutCourseInput>;
};
export type ContentNodeScalarWhereInput = {
    AND?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
    OR?: Prisma.ContentNodeScalarWhereInput[];
    NOT?: Prisma.ContentNodeScalarWhereInput | Prisma.ContentNodeScalarWhereInput[];
    id?: Prisma.StringFilter<"ContentNode"> | string;
    courseId?: Prisma.StringFilter<"ContentNode"> | string;
    parentId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    nodeType?: Prisma.EnumNodeTypeFilter<"ContentNode"> | $Enums.NodeType;
    depth?: Prisma.IntFilter<"ContentNode"> | number;
    siblingScope?: Prisma.StringFilter<"ContentNode"> | string;
    sortKey?: Prisma.StringFilter<"ContentNode"> | string;
    title?: Prisma.StringFilter<"ContentNode"> | string;
    status?: Prisma.EnumNodeStatusFilter<"ContentNode"> | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFilter<"ContentNode"> | boolean;
    publishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    firstPublishedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    createdById?: Prisma.StringFilter<"ContentNode"> | string;
    updatedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ContentNode"> | Date | string | null;
    deletedById?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    deleteBatchId?: Prisma.StringNullableFilter<"ContentNode"> | string | null;
    aliveGuard?: Prisma.BoolNullableFilter<"ContentNode"> | boolean | null;
    lockVersion?: Prisma.IntFilter<"ContentNode"> | number;
    createdAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ContentNode"> | Date | string;
};
export type ContentNodeCreateWithoutChildrenInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutChildrenInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutChildrenInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutChildrenInput, Prisma.ContentNodeUncheckedCreateWithoutChildrenInput>;
};
export type ContentNodeCreateWithoutParentInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutParentInput = {
    id?: string;
    courseId: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutParentInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput>;
};
export type ContentNodeCreateManyParentInputEnvelope = {
    data: Prisma.ContentNodeCreateManyParentInput | Prisma.ContentNodeCreateManyParentInput[];
    skipDuplicates?: boolean;
};
export type ContentNodeUpsertWithoutChildrenInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutChildrenInput, Prisma.ContentNodeUncheckedUpdateWithoutChildrenInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutChildrenInput, Prisma.ContentNodeUncheckedCreateWithoutChildrenInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutChildrenInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutChildrenInput, Prisma.ContentNodeUncheckedUpdateWithoutChildrenInput>;
};
export type ContentNodeUpdateWithoutChildrenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutChildrenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUpsertWithWhereUniqueWithoutParentInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutParentInput, Prisma.ContentNodeUncheckedUpdateWithoutParentInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutParentInput, Prisma.ContentNodeUncheckedCreateWithoutParentInput>;
};
export type ContentNodeUpdateWithWhereUniqueWithoutParentInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutParentInput, Prisma.ContentNodeUncheckedUpdateWithoutParentInput>;
};
export type ContentNodeUpdateManyWithWhereWithoutParentInput = {
    where: Prisma.ContentNodeScalarWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateManyMutationInput, Prisma.ContentNodeUncheckedUpdateManyWithoutParentInput>;
};
export type ContentNodeCreateWithoutRevisionsInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutRevisionsInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutRevisionsInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutRevisionsInput, Prisma.ContentNodeUncheckedCreateWithoutRevisionsInput>;
};
export type ContentNodeUpsertWithoutRevisionsInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutRevisionsInput, Prisma.ContentNodeUncheckedUpdateWithoutRevisionsInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutRevisionsInput, Prisma.ContentNodeUncheckedCreateWithoutRevisionsInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutRevisionsInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutRevisionsInput, Prisma.ContentNodeUncheckedUpdateWithoutRevisionsInput>;
};
export type ContentNodeUpdateWithoutRevisionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutRevisionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeCreateWithoutQuizInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutQuizInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutQuizInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutQuizInput, Prisma.ContentNodeUncheckedCreateWithoutQuizInput>;
};
export type ContentNodeUpsertWithoutQuizInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutQuizInput, Prisma.ContentNodeUncheckedUpdateWithoutQuizInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutQuizInput, Prisma.ContentNodeUncheckedCreateWithoutQuizInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutQuizInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutQuizInput, Prisma.ContentNodeUncheckedUpdateWithoutQuizInput>;
};
export type ContentNodeUpdateWithoutQuizInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutQuizInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeCreateWithoutLastAccessedByInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutLastAccessedByInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutLastAccessedByInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedCreateWithoutLastAccessedByInput>;
};
export type ContentNodeUpsertWithoutLastAccessedByInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedUpdateWithoutLastAccessedByInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedCreateWithoutLastAccessedByInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutLastAccessedByInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutLastAccessedByInput, Prisma.ContentNodeUncheckedUpdateWithoutLastAccessedByInput>;
};
export type ContentNodeUpdateWithoutLastAccessedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutLastAccessedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeCreateWithoutProgressInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestCreateNestedManyWithoutNodeInput;
};
export type ContentNodeUncheckedCreateWithoutProgressInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedCreateNestedManyWithoutNodeInput;
};
export type ContentNodeCreateOrConnectWithoutProgressInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutProgressInput, Prisma.ContentNodeUncheckedCreateWithoutProgressInput>;
};
export type ContentNodeUpsertWithoutProgressInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutProgressInput, Prisma.ContentNodeUncheckedUpdateWithoutProgressInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutProgressInput, Prisma.ContentNodeUncheckedCreateWithoutProgressInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutProgressInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutProgressInput, Prisma.ContentNodeUncheckedUpdateWithoutProgressInput>;
};
export type ContentNodeUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutProgressInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeCreateWithoutRestoreRequestsInput = {
    id?: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    course: Prisma.CourseCreateNestedOneWithoutNodesInput;
    parent?: Prisma.ContentNodeCreateNestedOneWithoutChildrenInput;
    children?: Prisma.ContentNodeCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentCreateNestedManyWithoutLastNodeInput;
};
export type ContentNodeUncheckedCreateWithoutRestoreRequestsInput = {
    id?: string;
    courseId: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    children?: Prisma.ContentNodeUncheckedCreateNestedManyWithoutParentInput;
    revisions?: Prisma.ContentRevisionUncheckedCreateNestedManyWithoutNodeInput;
    quiz?: Prisma.QuizUncheckedCreateNestedOneWithoutNodeInput;
    progress?: Prisma.LessonProgressUncheckedCreateNestedManyWithoutNodeInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedCreateNestedManyWithoutLastNodeInput;
};
export type ContentNodeCreateOrConnectWithoutRestoreRequestsInput = {
    where: Prisma.ContentNodeWhereUniqueInput;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedCreateWithoutRestoreRequestsInput>;
};
export type ContentNodeUpsertWithoutRestoreRequestsInput = {
    update: Prisma.XOR<Prisma.ContentNodeUpdateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedUpdateWithoutRestoreRequestsInput>;
    create: Prisma.XOR<Prisma.ContentNodeCreateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedCreateWithoutRestoreRequestsInput>;
    where?: Prisma.ContentNodeWhereInput;
};
export type ContentNodeUpdateToOneWithWhereWithoutRestoreRequestsInput = {
    where?: Prisma.ContentNodeWhereInput;
    data: Prisma.XOR<Prisma.ContentNodeUpdateWithoutRestoreRequestsInput, Prisma.ContentNodeUncheckedUpdateWithoutRestoreRequestsInput>;
};
export type ContentNodeUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutRestoreRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
};
export type ContentNodeCreateManyCourseInput = {
    id?: string;
    parentId?: string | null;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentNodeUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parent?: Prisma.ContentNodeUpdateOneWithoutChildrenNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ContentNodeCreateManyParentInput = {
    id?: string;
    courseId: string;
    nodeType: $Enums.NodeType;
    depth?: number;
    siblingScope?: string;
    sortKey: string;
    title: string;
    status?: $Enums.NodeStatus;
    isFreePreview?: boolean;
    publishedAt?: Date | string | null;
    firstPublishedAt?: Date | string | null;
    createdById: string;
    updatedById?: string | null;
    deletedAt?: Date | string | null;
    deletedById?: string | null;
    deleteBatchId?: string | null;
    aliveGuard?: boolean | null;
    lockVersion?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ContentNodeUpdateWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    course?: Prisma.CourseUpdateOneRequiredWithoutNodesNestedInput;
    children?: Prisma.ContentNodeUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    children?: Prisma.ContentNodeUncheckedUpdateManyWithoutParentNestedInput;
    revisions?: Prisma.ContentRevisionUncheckedUpdateManyWithoutNodeNestedInput;
    quiz?: Prisma.QuizUncheckedUpdateOneWithoutNodeNestedInput;
    progress?: Prisma.LessonProgressUncheckedUpdateManyWithoutNodeNestedInput;
    lastAccessedBy?: Prisma.EnrollmentUncheckedUpdateManyWithoutLastNodeNestedInput;
    restoreRequests?: Prisma.NodeRestoreRequestUncheckedUpdateManyWithoutNodeNestedInput;
};
export type ContentNodeUncheckedUpdateManyWithoutParentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    nodeType?: Prisma.EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType;
    depth?: Prisma.IntFieldUpdateOperationsInput | number;
    siblingScope?: Prisma.StringFieldUpdateOperationsInput | string;
    sortKey?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumNodeStatusFieldUpdateOperationsInput | $Enums.NodeStatus;
    isFreePreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    firstPublishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdById?: Prisma.StringFieldUpdateOperationsInput | string;
    updatedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deleteBatchId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    aliveGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    lockVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type ContentNodeCountOutputType
 */
export type ContentNodeCountOutputType = {
    children: number;
    revisions: number;
    progress: number;
    lastAccessedBy: number;
    restoreRequests: number;
};
export type ContentNodeCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    children?: boolean | ContentNodeCountOutputTypeCountChildrenArgs;
    revisions?: boolean | ContentNodeCountOutputTypeCountRevisionsArgs;
    progress?: boolean | ContentNodeCountOutputTypeCountProgressArgs;
    lastAccessedBy?: boolean | ContentNodeCountOutputTypeCountLastAccessedByArgs;
    restoreRequests?: boolean | ContentNodeCountOutputTypeCountRestoreRequestsArgs;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNodeCountOutputType
     */
    select?: Prisma.ContentNodeCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeCountChildrenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentNodeWhereInput;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeCountRevisionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ContentRevisionWhereInput;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeCountProgressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LessonProgressWhereInput;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeCountLastAccessedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EnrollmentWhereInput;
};
/**
 * ContentNodeCountOutputType without action
 */
export type ContentNodeCountOutputTypeCountRestoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NodeRestoreRequestWhereInput;
};
export type ContentNodeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    courseId?: boolean;
    parentId?: boolean;
    nodeType?: boolean;
    depth?: boolean;
    siblingScope?: boolean;
    sortKey?: boolean;
    title?: boolean;
    status?: boolean;
    isFreePreview?: boolean;
    publishedAt?: boolean;
    firstPublishedAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    deleteBatchId?: boolean;
    aliveGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    parent?: boolean | Prisma.ContentNode$parentArgs<ExtArgs>;
    children?: boolean | Prisma.ContentNode$childrenArgs<ExtArgs>;
    revisions?: boolean | Prisma.ContentNode$revisionsArgs<ExtArgs>;
    quiz?: boolean | Prisma.ContentNode$quizArgs<ExtArgs>;
    progress?: boolean | Prisma.ContentNode$progressArgs<ExtArgs>;
    lastAccessedBy?: boolean | Prisma.ContentNode$lastAccessedByArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.ContentNode$restoreRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.ContentNodeCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["contentNode"]>;
export type ContentNodeSelectScalar = {
    id?: boolean;
    courseId?: boolean;
    parentId?: boolean;
    nodeType?: boolean;
    depth?: boolean;
    siblingScope?: boolean;
    sortKey?: boolean;
    title?: boolean;
    status?: boolean;
    isFreePreview?: boolean;
    publishedAt?: boolean;
    firstPublishedAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    deletedAt?: boolean;
    deletedById?: boolean;
    deleteBatchId?: boolean;
    aliveGuard?: boolean;
    lockVersion?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ContentNodeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "courseId" | "parentId" | "nodeType" | "depth" | "siblingScope" | "sortKey" | "title" | "status" | "isFreePreview" | "publishedAt" | "firstPublishedAt" | "createdById" | "updatedById" | "deletedAt" | "deletedById" | "deleteBatchId" | "aliveGuard" | "lockVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["contentNode"]>;
export type ContentNodeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    parent?: boolean | Prisma.ContentNode$parentArgs<ExtArgs>;
    children?: boolean | Prisma.ContentNode$childrenArgs<ExtArgs>;
    revisions?: boolean | Prisma.ContentNode$revisionsArgs<ExtArgs>;
    quiz?: boolean | Prisma.ContentNode$quizArgs<ExtArgs>;
    progress?: boolean | Prisma.ContentNode$progressArgs<ExtArgs>;
    lastAccessedBy?: boolean | Prisma.ContentNode$lastAccessedByArgs<ExtArgs>;
    restoreRequests?: boolean | Prisma.ContentNode$restoreRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.ContentNodeCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $ContentNodePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ContentNode";
    objects: {
        course: Prisma.$CoursePayload<ExtArgs>;
        parent: Prisma.$ContentNodePayload<ExtArgs> | null;
        children: Prisma.$ContentNodePayload<ExtArgs>[];
        revisions: Prisma.$ContentRevisionPayload<ExtArgs>[];
        quiz: Prisma.$QuizPayload<ExtArgs> | null;
        progress: Prisma.$LessonProgressPayload<ExtArgs>[];
        lastAccessedBy: Prisma.$EnrollmentPayload<ExtArgs>[];
        restoreRequests: Prisma.$NodeRestoreRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        courseId: string;
        parentId: string | null;
        nodeType: $Enums.NodeType;
        /**
         * 0 = chapter … 3 = leaf under a sub-section (trigger).
         */
        depth: number;
        /**
         * = COALESCE(parent_id, course_id) (trigger): makes chapters siblings too.
         */
        siblingScope: string;
        /**
         * Fractional index (npm `fractional-indexing`, base-36 lower-case digits).
         * A drag-and-drop updates one row. CHECK: ^[0-9a-z]+$
         */
        sortKey: string;
        title: string;
        status: $Enums.NodeStatus;
        /**
         * T-08 / V-04. Only LESSON nodes (CHECK).
         */
        isFreePreview: boolean;
        publishedAt: Date | null;
        firstPublishedAt: Date | null;
        createdById: string;
        updatedById: string | null;
        deletedAt: Date | null;
        deletedById: string | null;
        /**
         * Shared by every node deleted in one action, so a restore brings back
         * exactly that subtree and not lessons deleted earlier on their own.
         */
        deleteBatchId: string | null;
        /**
         * 1 while not deleted (trigger) → sibling sort keys unique among live nodes.
         */
        aliveGuard: boolean | null;
        lockVersion: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["contentNode"]>;
    composites: {};
};
export type ContentNodeGetPayload<S extends boolean | null | undefined | ContentNodeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ContentNodePayload, S>;
export type ContentNodeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ContentNodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ContentNodeCountAggregateInputType | true;
};
export interface ContentNodeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ContentNode'];
        meta: {
            name: 'ContentNode';
        };
    };
    /**
     * Find zero or one ContentNode that matches the filter.
     * @param {ContentNodeFindUniqueArgs} args - Arguments to find a ContentNode
     * @example
     * // Get one ContentNode
     * const contentNode = await prisma.contentNode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContentNodeFindUniqueArgs>(args: Prisma.SelectSubset<T, ContentNodeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ContentNode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContentNodeFindUniqueOrThrowArgs} args - Arguments to find a ContentNode
     * @example
     * // Get one ContentNode
     * const contentNode = await prisma.contentNode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContentNodeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ContentNodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentNode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeFindFirstArgs} args - Arguments to find a ContentNode
     * @example
     * // Get one ContentNode
     * const contentNode = await prisma.contentNode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContentNodeFindFirstArgs>(args?: Prisma.SelectSubset<T, ContentNodeFindFirstArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ContentNode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeFindFirstOrThrowArgs} args - Arguments to find a ContentNode
     * @example
     * // Get one ContentNode
     * const contentNode = await prisma.contentNode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContentNodeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ContentNodeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ContentNodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContentNodes
     * const contentNodes = await prisma.contentNode.findMany()
     *
     * // Get first 10 ContentNodes
     * const contentNodes = await prisma.contentNode.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const contentNodeWithIdOnly = await prisma.contentNode.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ContentNodeFindManyArgs>(args?: Prisma.SelectSubset<T, ContentNodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ContentNode.
     * @param {ContentNodeCreateArgs} args - Arguments to create a ContentNode.
     * @example
     * // Create one ContentNode
     * const ContentNode = await prisma.contentNode.create({
     *   data: {
     *     // ... data to create a ContentNode
     *   }
     * })
     *
     */
    create<T extends ContentNodeCreateArgs>(args: Prisma.SelectSubset<T, ContentNodeCreateArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ContentNodes.
     * @param {ContentNodeCreateManyArgs} args - Arguments to create many ContentNodes.
     * @example
     * // Create many ContentNodes
     * const contentNode = await prisma.contentNode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ContentNodeCreateManyArgs>(args?: Prisma.SelectSubset<T, ContentNodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a ContentNode.
     * @param {ContentNodeDeleteArgs} args - Arguments to delete one ContentNode.
     * @example
     * // Delete one ContentNode
     * const ContentNode = await prisma.contentNode.delete({
     *   where: {
     *     // ... filter to delete one ContentNode
     *   }
     * })
     *
     */
    delete<T extends ContentNodeDeleteArgs>(args: Prisma.SelectSubset<T, ContentNodeDeleteArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ContentNode.
     * @param {ContentNodeUpdateArgs} args - Arguments to update one ContentNode.
     * @example
     * // Update one ContentNode
     * const contentNode = await prisma.contentNode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ContentNodeUpdateArgs>(args: Prisma.SelectSubset<T, ContentNodeUpdateArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ContentNodes.
     * @param {ContentNodeDeleteManyArgs} args - Arguments to filter ContentNodes to delete.
     * @example
     * // Delete a few ContentNodes
     * const { count } = await prisma.contentNode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ContentNodeDeleteManyArgs>(args?: Prisma.SelectSubset<T, ContentNodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ContentNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContentNodes
     * const contentNode = await prisma.contentNode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ContentNodeUpdateManyArgs>(args: Prisma.SelectSubset<T, ContentNodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one ContentNode.
     * @param {ContentNodeUpsertArgs} args - Arguments to update or create a ContentNode.
     * @example
     * // Update or create a ContentNode
     * const contentNode = await prisma.contentNode.upsert({
     *   create: {
     *     // ... data to create a ContentNode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContentNode we want to update
     *   }
     * })
     */
    upsert<T extends ContentNodeUpsertArgs>(args: Prisma.SelectSubset<T, ContentNodeUpsertArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ContentNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeCountArgs} args - Arguments to filter ContentNodes to count.
     * @example
     * // Count the number of ContentNodes
     * const count = await prisma.contentNode.count({
     *   where: {
     *     // ... the filter for the ContentNodes we want to count
     *   }
     * })
    **/
    count<T extends ContentNodeCountArgs>(args?: Prisma.Subset<T, ContentNodeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ContentNodeCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ContentNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ContentNodeAggregateArgs>(args: Prisma.Subset<T, ContentNodeAggregateArgs>): Prisma.PrismaPromise<GetContentNodeAggregateType<T>>;
    /**
     * Group by ContentNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentNodeGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ContentNodeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ContentNodeGroupByArgs['orderBy'];
    } : {
        orderBy?: ContentNodeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ContentNodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentNodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ContentNode model
     */
    readonly fields: ContentNodeFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ContentNode.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ContentNodeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parent<T extends Prisma.ContentNode$parentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$parentArgs<ExtArgs>>): Prisma.Prisma__ContentNodeClient<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    children<T extends Prisma.ContentNode$childrenArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    revisions<T extends Prisma.ContentNode$revisionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$revisionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ContentRevisionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quiz<T extends Prisma.ContentNode$quizArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$quizArgs<ExtArgs>>): Prisma.Prisma__QuizClient<runtime.Types.Result.GetResult<Prisma.$QuizPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    progress<T extends Prisma.ContentNode$progressArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$progressArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LessonProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lastAccessedBy<T extends Prisma.ContentNode$lastAccessedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$lastAccessedByArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    restoreRequests<T extends Prisma.ContentNode$restoreRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ContentNode$restoreRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NodeRestoreRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ContentNode model
 */
export interface ContentNodeFieldRefs {
    readonly id: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly courseId: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly parentId: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly nodeType: Prisma.FieldRef<"ContentNode", 'NodeType'>;
    readonly depth: Prisma.FieldRef<"ContentNode", 'Int'>;
    readonly siblingScope: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly sortKey: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly title: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly status: Prisma.FieldRef<"ContentNode", 'NodeStatus'>;
    readonly isFreePreview: Prisma.FieldRef<"ContentNode", 'Boolean'>;
    readonly publishedAt: Prisma.FieldRef<"ContentNode", 'DateTime'>;
    readonly firstPublishedAt: Prisma.FieldRef<"ContentNode", 'DateTime'>;
    readonly createdById: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly updatedById: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly deletedAt: Prisma.FieldRef<"ContentNode", 'DateTime'>;
    readonly deletedById: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly deleteBatchId: Prisma.FieldRef<"ContentNode", 'String'>;
    readonly aliveGuard: Prisma.FieldRef<"ContentNode", 'Boolean'>;
    readonly lockVersion: Prisma.FieldRef<"ContentNode", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"ContentNode", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ContentNode", 'DateTime'>;
}
/**
 * ContentNode findUnique
 */
export type ContentNodeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter, which ContentNode to fetch.
     */
    where: Prisma.ContentNodeWhereUniqueInput;
};
/**
 * ContentNode findUniqueOrThrow
 */
export type ContentNodeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter, which ContentNode to fetch.
     */
    where: Prisma.ContentNodeWhereUniqueInput;
};
/**
 * ContentNode findFirst
 */
export type ContentNodeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter, which ContentNode to fetch.
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentNodes to fetch.
     */
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentNodes.
     */
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentNodes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentNodes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentNodes.
     */
    distinct?: Prisma.ContentNodeScalarFieldEnum | Prisma.ContentNodeScalarFieldEnum[];
};
/**
 * ContentNode findFirstOrThrow
 */
export type ContentNodeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter, which ContentNode to fetch.
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentNodes to fetch.
     */
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ContentNodes.
     */
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentNodes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentNodes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentNodes.
     */
    distinct?: Prisma.ContentNodeScalarFieldEnum | Prisma.ContentNodeScalarFieldEnum[];
};
/**
 * ContentNode findMany
 */
export type ContentNodeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter, which ContentNodes to fetch.
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ContentNodes to fetch.
     */
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ContentNodes.
     */
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ContentNodes from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ContentNodes.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ContentNodes.
     */
    distinct?: Prisma.ContentNodeScalarFieldEnum | Prisma.ContentNodeScalarFieldEnum[];
};
/**
 * ContentNode create
 */
export type ContentNodeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * The data needed to create a ContentNode.
     */
    data: Prisma.XOR<Prisma.ContentNodeCreateInput, Prisma.ContentNodeUncheckedCreateInput>;
};
/**
 * ContentNode createMany
 */
export type ContentNodeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContentNodes.
     */
    data: Prisma.ContentNodeCreateManyInput | Prisma.ContentNodeCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ContentNode update
 */
export type ContentNodeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * The data needed to update a ContentNode.
     */
    data: Prisma.XOR<Prisma.ContentNodeUpdateInput, Prisma.ContentNodeUncheckedUpdateInput>;
    /**
     * Choose, which ContentNode to update.
     */
    where: Prisma.ContentNodeWhereUniqueInput;
};
/**
 * ContentNode updateMany
 */
export type ContentNodeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ContentNodes.
     */
    data: Prisma.XOR<Prisma.ContentNodeUpdateManyMutationInput, Prisma.ContentNodeUncheckedUpdateManyInput>;
    /**
     * Filter which ContentNodes to update
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * Limit how many ContentNodes to update.
     */
    limit?: number;
};
/**
 * ContentNode upsert
 */
export type ContentNodeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * The filter to search for the ContentNode to update in case it exists.
     */
    where: Prisma.ContentNodeWhereUniqueInput;
    /**
     * In case the ContentNode found by the `where` argument doesn't exist, create a new ContentNode with this data.
     */
    create: Prisma.XOR<Prisma.ContentNodeCreateInput, Prisma.ContentNodeUncheckedCreateInput>;
    /**
     * In case the ContentNode was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ContentNodeUpdateInput, Prisma.ContentNodeUncheckedUpdateInput>;
};
/**
 * ContentNode delete
 */
export type ContentNodeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    /**
     * Filter which ContentNode to delete.
     */
    where: Prisma.ContentNodeWhereUniqueInput;
};
/**
 * ContentNode deleteMany
 */
export type ContentNodeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ContentNodes to delete
     */
    where?: Prisma.ContentNodeWhereInput;
    /**
     * Limit how many ContentNodes to delete.
     */
    limit?: number;
};
/**
 * ContentNode.parent
 */
export type ContentNode$parentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    where?: Prisma.ContentNodeWhereInput;
};
/**
 * ContentNode.children
 */
export type ContentNode$childrenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
    where?: Prisma.ContentNodeWhereInput;
    orderBy?: Prisma.ContentNodeOrderByWithRelationInput | Prisma.ContentNodeOrderByWithRelationInput[];
    cursor?: Prisma.ContentNodeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentNodeScalarFieldEnum | Prisma.ContentNodeScalarFieldEnum[];
};
/**
 * ContentNode.revisions
 */
export type ContentNode$revisionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.ContentRevisionWhereInput;
    orderBy?: Prisma.ContentRevisionOrderByWithRelationInput | Prisma.ContentRevisionOrderByWithRelationInput[];
    cursor?: Prisma.ContentRevisionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ContentRevisionScalarFieldEnum | Prisma.ContentRevisionScalarFieldEnum[];
};
/**
 * ContentNode.quiz
 */
export type ContentNode$quizArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Quiz
     */
    select?: Prisma.QuizSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Quiz
     */
    omit?: Prisma.QuizOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizInclude<ExtArgs> | null;
    where?: Prisma.QuizWhereInput;
};
/**
 * ContentNode.progress
 */
export type ContentNode$progressArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LessonProgress
     */
    select?: Prisma.LessonProgressSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the LessonProgress
     */
    omit?: Prisma.LessonProgressOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.LessonProgressInclude<ExtArgs> | null;
    where?: Prisma.LessonProgressWhereInput;
    orderBy?: Prisma.LessonProgressOrderByWithRelationInput | Prisma.LessonProgressOrderByWithRelationInput[];
    cursor?: Prisma.LessonProgressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LessonProgressScalarFieldEnum | Prisma.LessonProgressScalarFieldEnum[];
};
/**
 * ContentNode.lastAccessedBy
 */
export type ContentNode$lastAccessedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enrollment
     */
    select?: Prisma.EnrollmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Enrollment
     */
    omit?: Prisma.EnrollmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.EnrollmentInclude<ExtArgs> | null;
    where?: Prisma.EnrollmentWhereInput;
    orderBy?: Prisma.EnrollmentOrderByWithRelationInput | Prisma.EnrollmentOrderByWithRelationInput[];
    cursor?: Prisma.EnrollmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EnrollmentScalarFieldEnum | Prisma.EnrollmentScalarFieldEnum[];
};
/**
 * ContentNode.restoreRequests
 */
export type ContentNode$restoreRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NodeRestoreRequest
     */
    select?: Prisma.NodeRestoreRequestSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the NodeRestoreRequest
     */
    omit?: Prisma.NodeRestoreRequestOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NodeRestoreRequestInclude<ExtArgs> | null;
    where?: Prisma.NodeRestoreRequestWhereInput;
    orderBy?: Prisma.NodeRestoreRequestOrderByWithRelationInput | Prisma.NodeRestoreRequestOrderByWithRelationInput[];
    cursor?: Prisma.NodeRestoreRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NodeRestoreRequestScalarFieldEnum | Prisma.NodeRestoreRequestScalarFieldEnum[];
};
/**
 * ContentNode without action
 */
export type ContentNodeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentNode
     */
    select?: Prisma.ContentNodeSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ContentNode
     */
    omit?: Prisma.ContentNodeOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ContentNodeInclude<ExtArgs> | null;
};
