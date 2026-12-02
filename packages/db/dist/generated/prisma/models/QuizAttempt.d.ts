import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model QuizAttempt
 * One row per attempt with a frozen copy of the questions, so later edits
 * never change a past score. Submitted attempts are final (trigger).
 */
export type QuizAttemptModel = runtime.Types.Result.DefaultSelection<Prisma.$QuizAttemptPayload>;
export type AggregateQuizAttempt = {
    _count: QuizAttemptCountAggregateOutputType | null;
    _avg: QuizAttemptAvgAggregateOutputType | null;
    _sum: QuizAttemptSumAggregateOutputType | null;
    _min: QuizAttemptMinAggregateOutputType | null;
    _max: QuizAttemptMaxAggregateOutputType | null;
};
export type QuizAttemptAvgAggregateOutputType = {
    attemptNo: number | null;
    quizVersion: number | null;
    scorePoints: runtime.Decimal | null;
    maxPoints: runtime.Decimal | null;
    scorePercent: runtime.Decimal | null;
};
export type QuizAttemptSumAggregateOutputType = {
    attemptNo: number | null;
    quizVersion: number | null;
    scorePoints: runtime.Decimal | null;
    maxPoints: runtime.Decimal | null;
    scorePercent: runtime.Decimal | null;
};
export type QuizAttemptMinAggregateOutputType = {
    id: string | null;
    quizId: string | null;
    courseId: string | null;
    userId: string | null;
    attemptNo: number | null;
    quizVersion: number | null;
    status: $Enums.AttemptStatus | null;
    scorePoints: runtime.Decimal | null;
    maxPoints: runtime.Decimal | null;
    scorePercent: runtime.Decimal | null;
    passed: boolean | null;
    isTeacherPreview: boolean | null;
    startedAt: Date | null;
    submittedAt: Date | null;
    inProgressGuard: boolean | null;
};
export type QuizAttemptMaxAggregateOutputType = {
    id: string | null;
    quizId: string | null;
    courseId: string | null;
    userId: string | null;
    attemptNo: number | null;
    quizVersion: number | null;
    status: $Enums.AttemptStatus | null;
    scorePoints: runtime.Decimal | null;
    maxPoints: runtime.Decimal | null;
    scorePercent: runtime.Decimal | null;
    passed: boolean | null;
    isTeacherPreview: boolean | null;
    startedAt: Date | null;
    submittedAt: Date | null;
    inProgressGuard: boolean | null;
};
export type QuizAttemptCountAggregateOutputType = {
    id: number;
    quizId: number;
    courseId: number;
    userId: number;
    attemptNo: number;
    quizVersion: number;
    status: number;
    questionsSnapshot: number;
    scorePoints: number;
    maxPoints: number;
    scorePercent: number;
    passed: number;
    isTeacherPreview: number;
    startedAt: number;
    submittedAt: number;
    inProgressGuard: number;
    _all: number;
};
export type QuizAttemptAvgAggregateInputType = {
    attemptNo?: true;
    quizVersion?: true;
    scorePoints?: true;
    maxPoints?: true;
    scorePercent?: true;
};
export type QuizAttemptSumAggregateInputType = {
    attemptNo?: true;
    quizVersion?: true;
    scorePoints?: true;
    maxPoints?: true;
    scorePercent?: true;
};
export type QuizAttemptMinAggregateInputType = {
    id?: true;
    quizId?: true;
    courseId?: true;
    userId?: true;
    attemptNo?: true;
    quizVersion?: true;
    status?: true;
    scorePoints?: true;
    maxPoints?: true;
    scorePercent?: true;
    passed?: true;
    isTeacherPreview?: true;
    startedAt?: true;
    submittedAt?: true;
    inProgressGuard?: true;
};
export type QuizAttemptMaxAggregateInputType = {
    id?: true;
    quizId?: true;
    courseId?: true;
    userId?: true;
    attemptNo?: true;
    quizVersion?: true;
    status?: true;
    scorePoints?: true;
    maxPoints?: true;
    scorePercent?: true;
    passed?: true;
    isTeacherPreview?: true;
    startedAt?: true;
    submittedAt?: true;
    inProgressGuard?: true;
};
export type QuizAttemptCountAggregateInputType = {
    id?: true;
    quizId?: true;
    courseId?: true;
    userId?: true;
    attemptNo?: true;
    quizVersion?: true;
    status?: true;
    questionsSnapshot?: true;
    scorePoints?: true;
    maxPoints?: true;
    scorePercent?: true;
    passed?: true;
    isTeacherPreview?: true;
    startedAt?: true;
    submittedAt?: true;
    inProgressGuard?: true;
    _all?: true;
};
export type QuizAttemptAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which QuizAttempt to aggregate.
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QuizAttempts to fetch.
     */
    orderBy?: Prisma.QuizAttemptOrderByWithRelationInput | Prisma.QuizAttemptOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.QuizAttemptWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QuizAttempts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QuizAttempts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned QuizAttempts
    **/
    _count?: true | QuizAttemptCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: QuizAttemptAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: QuizAttemptSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: QuizAttemptMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: QuizAttemptMaxAggregateInputType;
};
export type GetQuizAttemptAggregateType<T extends QuizAttemptAggregateArgs> = {
    [P in keyof T & keyof AggregateQuizAttempt]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQuizAttempt[P]> : Prisma.GetScalarType<T[P], AggregateQuizAttempt[P]>;
};
export type QuizAttemptGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuizAttemptWhereInput;
    orderBy?: Prisma.QuizAttemptOrderByWithAggregationInput | Prisma.QuizAttemptOrderByWithAggregationInput[];
    by: Prisma.QuizAttemptScalarFieldEnum[] | Prisma.QuizAttemptScalarFieldEnum;
    having?: Prisma.QuizAttemptScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QuizAttemptCountAggregateInputType | true;
    _avg?: QuizAttemptAvgAggregateInputType;
    _sum?: QuizAttemptSumAggregateInputType;
    _min?: QuizAttemptMinAggregateInputType;
    _max?: QuizAttemptMaxAggregateInputType;
};
export type QuizAttemptGroupByOutputType = {
    id: string;
    quizId: string;
    courseId: string;
    userId: string;
    attemptNo: number;
    quizVersion: number;
    status: $Enums.AttemptStatus;
    questionsSnapshot: runtime.JsonValue;
    scorePoints: runtime.Decimal | null;
    maxPoints: runtime.Decimal | null;
    scorePercent: runtime.Decimal | null;
    passed: boolean | null;
    isTeacherPreview: boolean;
    startedAt: Date;
    submittedAt: Date | null;
    inProgressGuard: boolean | null;
    _count: QuizAttemptCountAggregateOutputType | null;
    _avg: QuizAttemptAvgAggregateOutputType | null;
    _sum: QuizAttemptSumAggregateOutputType | null;
    _min: QuizAttemptMinAggregateOutputType | null;
    _max: QuizAttemptMaxAggregateOutputType | null;
};
export type GetQuizAttemptGroupByPayload<T extends QuizAttemptGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QuizAttemptGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QuizAttemptGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QuizAttemptGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QuizAttemptGroupByOutputType[P]>;
}>>;
export type QuizAttemptWhereInput = {
    AND?: Prisma.QuizAttemptWhereInput | Prisma.QuizAttemptWhereInput[];
    OR?: Prisma.QuizAttemptWhereInput[];
    NOT?: Prisma.QuizAttemptWhereInput | Prisma.QuizAttemptWhereInput[];
    id?: Prisma.StringFilter<"QuizAttempt"> | string;
    quizId?: Prisma.StringFilter<"QuizAttempt"> | string;
    courseId?: Prisma.StringFilter<"QuizAttempt"> | string;
    userId?: Prisma.StringFilter<"QuizAttempt"> | string;
    attemptNo?: Prisma.IntFilter<"QuizAttempt"> | number;
    quizVersion?: Prisma.IntFilter<"QuizAttempt"> | number;
    status?: Prisma.EnumAttemptStatusFilter<"QuizAttempt"> | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonFilter<"QuizAttempt">;
    scorePoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
    isTeacherPreview?: Prisma.BoolFilter<"QuizAttempt"> | boolean;
    startedAt?: Prisma.DateTimeFilter<"QuizAttempt"> | Date | string;
    submittedAt?: Prisma.DateTimeNullableFilter<"QuizAttempt"> | Date | string | null;
    inProgressGuard?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
    quiz?: Prisma.XOR<Prisma.QuizScalarRelationFilter, Prisma.QuizWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    answers?: Prisma.QuizAttemptAnswerListRelationFilter;
};
export type QuizAttemptOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    quizId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    questionsSnapshot?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrderInput | Prisma.SortOrder;
    maxPoints?: Prisma.SortOrderInput | Prisma.SortOrder;
    scorePercent?: Prisma.SortOrderInput | Prisma.SortOrder;
    passed?: Prisma.SortOrderInput | Prisma.SortOrder;
    isTeacherPreview?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    inProgressGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    quiz?: Prisma.QuizOrderByWithRelationInput;
    course?: Prisma.CourseOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
    answers?: Prisma.QuizAttemptAnswerOrderByRelationAggregateInput;
    _relevance?: Prisma.QuizAttemptOrderByRelevanceInput;
};
export type QuizAttemptWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    quizId_userId_attemptNo?: Prisma.QuizAttemptQuizIdUserIdAttemptNoCompoundUniqueInput;
    quizId_userId_inProgressGuard?: Prisma.QuizAttemptQuizIdUserIdInProgressGuardCompoundUniqueInput;
    AND?: Prisma.QuizAttemptWhereInput | Prisma.QuizAttemptWhereInput[];
    OR?: Prisma.QuizAttemptWhereInput[];
    NOT?: Prisma.QuizAttemptWhereInput | Prisma.QuizAttemptWhereInput[];
    quizId?: Prisma.StringFilter<"QuizAttempt"> | string;
    courseId?: Prisma.StringFilter<"QuizAttempt"> | string;
    userId?: Prisma.StringFilter<"QuizAttempt"> | string;
    attemptNo?: Prisma.IntFilter<"QuizAttempt"> | number;
    quizVersion?: Prisma.IntFilter<"QuizAttempt"> | number;
    status?: Prisma.EnumAttemptStatusFilter<"QuizAttempt"> | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonFilter<"QuizAttempt">;
    scorePoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
    isTeacherPreview?: Prisma.BoolFilter<"QuizAttempt"> | boolean;
    startedAt?: Prisma.DateTimeFilter<"QuizAttempt"> | Date | string;
    submittedAt?: Prisma.DateTimeNullableFilter<"QuizAttempt"> | Date | string | null;
    inProgressGuard?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
    quiz?: Prisma.XOR<Prisma.QuizScalarRelationFilter, Prisma.QuizWhereInput>;
    course?: Prisma.XOR<Prisma.CourseScalarRelationFilter, Prisma.CourseWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    answers?: Prisma.QuizAttemptAnswerListRelationFilter;
}, "id" | "quizId_userId_attemptNo" | "quizId_userId_inProgressGuard">;
export type QuizAttemptOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    quizId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    questionsSnapshot?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrderInput | Prisma.SortOrder;
    maxPoints?: Prisma.SortOrderInput | Prisma.SortOrder;
    scorePercent?: Prisma.SortOrderInput | Prisma.SortOrder;
    passed?: Prisma.SortOrderInput | Prisma.SortOrder;
    isTeacherPreview?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    inProgressGuard?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.QuizAttemptCountOrderByAggregateInput;
    _avg?: Prisma.QuizAttemptAvgOrderByAggregateInput;
    _max?: Prisma.QuizAttemptMaxOrderByAggregateInput;
    _min?: Prisma.QuizAttemptMinOrderByAggregateInput;
    _sum?: Prisma.QuizAttemptSumOrderByAggregateInput;
};
export type QuizAttemptScalarWhereWithAggregatesInput = {
    AND?: Prisma.QuizAttemptScalarWhereWithAggregatesInput | Prisma.QuizAttemptScalarWhereWithAggregatesInput[];
    OR?: Prisma.QuizAttemptScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QuizAttemptScalarWhereWithAggregatesInput | Prisma.QuizAttemptScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"QuizAttempt"> | string;
    quizId?: Prisma.StringWithAggregatesFilter<"QuizAttempt"> | string;
    courseId?: Prisma.StringWithAggregatesFilter<"QuizAttempt"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"QuizAttempt"> | string;
    attemptNo?: Prisma.IntWithAggregatesFilter<"QuizAttempt"> | number;
    quizVersion?: Prisma.IntWithAggregatesFilter<"QuizAttempt"> | number;
    status?: Prisma.EnumAttemptStatusWithAggregatesFilter<"QuizAttempt"> | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonWithAggregatesFilter<"QuizAttempt">;
    scorePoints?: Prisma.DecimalNullableWithAggregatesFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.DecimalNullableWithAggregatesFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.DecimalNullableWithAggregatesFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableWithAggregatesFilter<"QuizAttempt"> | boolean | null;
    isTeacherPreview?: Prisma.BoolWithAggregatesFilter<"QuizAttempt"> | boolean;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"QuizAttempt"> | Date | string;
    submittedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"QuizAttempt"> | Date | string | null;
    inProgressGuard?: Prisma.BoolNullableWithAggregatesFilter<"QuizAttempt"> | boolean | null;
};
export type QuizAttemptCreateInput = {
    id?: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    quiz: Prisma.QuizCreateNestedOneWithoutAttemptsInput;
    course: Prisma.CourseCreateNestedOneWithoutQuizAttemptsInput;
    user: Prisma.UserCreateNestedOneWithoutQuizAttemptsInput;
    answers?: Prisma.QuizAttemptAnswerCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptUncheckedCreateInput = {
    id?: string;
    quizId: string;
    courseId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    quiz?: Prisma.QuizUpdateOneRequiredWithoutAttemptsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    answers?: Prisma.QuizAttemptAnswerUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptCreateManyInput = {
    id?: string;
    quizId: string;
    courseId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
};
export type QuizAttemptUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type QuizAttemptUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type QuizAttemptListRelationFilter = {
    every?: Prisma.QuizAttemptWhereInput;
    some?: Prisma.QuizAttemptWhereInput;
    none?: Prisma.QuizAttemptWhereInput;
};
export type QuizAttemptOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QuizAttemptOrderByRelevanceInput = {
    fields: Prisma.QuizAttemptOrderByRelevanceFieldEnum | Prisma.QuizAttemptOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type QuizAttemptQuizIdUserIdAttemptNoCompoundUniqueInput = {
    quizId: string;
    userId: string;
    attemptNo: number;
};
export type QuizAttemptQuizIdUserIdInProgressGuardCompoundUniqueInput = {
    quizId: string;
    userId: string;
    inProgressGuard: boolean;
};
export type QuizAttemptCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    quizId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    questionsSnapshot?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrder;
    maxPoints?: Prisma.SortOrder;
    scorePercent?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    isTeacherPreview?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
    inProgressGuard?: Prisma.SortOrder;
};
export type QuizAttemptAvgOrderByAggregateInput = {
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrder;
    maxPoints?: Prisma.SortOrder;
    scorePercent?: Prisma.SortOrder;
};
export type QuizAttemptMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    quizId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrder;
    maxPoints?: Prisma.SortOrder;
    scorePercent?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    isTeacherPreview?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
    inProgressGuard?: Prisma.SortOrder;
};
export type QuizAttemptMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    quizId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrder;
    maxPoints?: Prisma.SortOrder;
    scorePercent?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    isTeacherPreview?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
    inProgressGuard?: Prisma.SortOrder;
};
export type QuizAttemptSumOrderByAggregateInput = {
    attemptNo?: Prisma.SortOrder;
    quizVersion?: Prisma.SortOrder;
    scorePoints?: Prisma.SortOrder;
    maxPoints?: Prisma.SortOrder;
    scorePercent?: Prisma.SortOrder;
};
export type QuizAttemptScalarRelationFilter = {
    is?: Prisma.QuizAttemptWhereInput;
    isNot?: Prisma.QuizAttemptWhereInput;
};
export type QuizAttemptCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput> | Prisma.QuizAttemptCreateWithoutUserInput[] | Prisma.QuizAttemptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutUserInput | Prisma.QuizAttemptCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.QuizAttemptCreateManyUserInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput> | Prisma.QuizAttemptCreateWithoutUserInput[] | Prisma.QuizAttemptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutUserInput | Prisma.QuizAttemptCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.QuizAttemptCreateManyUserInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput> | Prisma.QuizAttemptCreateWithoutUserInput[] | Prisma.QuizAttemptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutUserInput | Prisma.QuizAttemptCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutUserInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.QuizAttemptCreateManyUserInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutUserInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutUserInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type QuizAttemptUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput> | Prisma.QuizAttemptCreateWithoutUserInput[] | Prisma.QuizAttemptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutUserInput | Prisma.QuizAttemptCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutUserInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.QuizAttemptCreateManyUserInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutUserInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutUserInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type QuizAttemptCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput> | Prisma.QuizAttemptCreateWithoutCourseInput[] | Prisma.QuizAttemptUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutCourseInput | Prisma.QuizAttemptCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.QuizAttemptCreateManyCourseInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUncheckedCreateNestedManyWithoutCourseInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput> | Prisma.QuizAttemptCreateWithoutCourseInput[] | Prisma.QuizAttemptUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutCourseInput | Prisma.QuizAttemptCreateOrConnectWithoutCourseInput[];
    createMany?: Prisma.QuizAttemptCreateManyCourseInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput> | Prisma.QuizAttemptCreateWithoutCourseInput[] | Prisma.QuizAttemptUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutCourseInput | Prisma.QuizAttemptCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutCourseInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.QuizAttemptCreateManyCourseInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutCourseInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutCourseInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type QuizAttemptUncheckedUpdateManyWithoutCourseNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput> | Prisma.QuizAttemptCreateWithoutCourseInput[] | Prisma.QuizAttemptUncheckedCreateWithoutCourseInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutCourseInput | Prisma.QuizAttemptCreateOrConnectWithoutCourseInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutCourseInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutCourseInput[];
    createMany?: Prisma.QuizAttemptCreateManyCourseInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutCourseInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutCourseInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutCourseInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutCourseInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type QuizAttemptCreateNestedManyWithoutQuizInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput> | Prisma.QuizAttemptCreateWithoutQuizInput[] | Prisma.QuizAttemptUncheckedCreateWithoutQuizInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutQuizInput | Prisma.QuizAttemptCreateOrConnectWithoutQuizInput[];
    createMany?: Prisma.QuizAttemptCreateManyQuizInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUncheckedCreateNestedManyWithoutQuizInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput> | Prisma.QuizAttemptCreateWithoutQuizInput[] | Prisma.QuizAttemptUncheckedCreateWithoutQuizInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutQuizInput | Prisma.QuizAttemptCreateOrConnectWithoutQuizInput[];
    createMany?: Prisma.QuizAttemptCreateManyQuizInputEnvelope;
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
};
export type QuizAttemptUpdateManyWithoutQuizNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput> | Prisma.QuizAttemptCreateWithoutQuizInput[] | Prisma.QuizAttemptUncheckedCreateWithoutQuizInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutQuizInput | Prisma.QuizAttemptCreateOrConnectWithoutQuizInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutQuizInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutQuizInput[];
    createMany?: Prisma.QuizAttemptCreateManyQuizInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutQuizInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutQuizInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutQuizInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutQuizInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type QuizAttemptUncheckedUpdateManyWithoutQuizNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput> | Prisma.QuizAttemptCreateWithoutQuizInput[] | Prisma.QuizAttemptUncheckedCreateWithoutQuizInput[];
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutQuizInput | Prisma.QuizAttemptCreateOrConnectWithoutQuizInput[];
    upsert?: Prisma.QuizAttemptUpsertWithWhereUniqueWithoutQuizInput | Prisma.QuizAttemptUpsertWithWhereUniqueWithoutQuizInput[];
    createMany?: Prisma.QuizAttemptCreateManyQuizInputEnvelope;
    set?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    disconnect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    delete?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    connect?: Prisma.QuizAttemptWhereUniqueInput | Prisma.QuizAttemptWhereUniqueInput[];
    update?: Prisma.QuizAttemptUpdateWithWhereUniqueWithoutQuizInput | Prisma.QuizAttemptUpdateWithWhereUniqueWithoutQuizInput[];
    updateMany?: Prisma.QuizAttemptUpdateManyWithWhereWithoutQuizInput | Prisma.QuizAttemptUpdateManyWithWhereWithoutQuizInput[];
    deleteMany?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
};
export type EnumAttemptStatusFieldUpdateOperationsInput = {
    set?: $Enums.AttemptStatus;
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type QuizAttemptCreateNestedOneWithoutAnswersInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutAnswersInput, Prisma.QuizAttemptUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutAnswersInput;
    connect?: Prisma.QuizAttemptWhereUniqueInput;
};
export type QuizAttemptUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: Prisma.XOR<Prisma.QuizAttemptCreateWithoutAnswersInput, Prisma.QuizAttemptUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.QuizAttemptCreateOrConnectWithoutAnswersInput;
    upsert?: Prisma.QuizAttemptUpsertWithoutAnswersInput;
    connect?: Prisma.QuizAttemptWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuizAttemptUpdateToOneWithWhereWithoutAnswersInput, Prisma.QuizAttemptUpdateWithoutAnswersInput>, Prisma.QuizAttemptUncheckedUpdateWithoutAnswersInput>;
};
export type QuizAttemptCreateWithoutUserInput = {
    id?: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    quiz: Prisma.QuizCreateNestedOneWithoutAttemptsInput;
    course: Prisma.CourseCreateNestedOneWithoutQuizAttemptsInput;
    answers?: Prisma.QuizAttemptAnswerCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptUncheckedCreateWithoutUserInput = {
    id?: string;
    quizId: string;
    courseId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptCreateOrConnectWithoutUserInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput>;
};
export type QuizAttemptCreateManyUserInputEnvelope = {
    data: Prisma.QuizAttemptCreateManyUserInput | Prisma.QuizAttemptCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type QuizAttemptUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutUserInput, Prisma.QuizAttemptUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutUserInput, Prisma.QuizAttemptUncheckedCreateWithoutUserInput>;
};
export type QuizAttemptUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutUserInput, Prisma.QuizAttemptUncheckedUpdateWithoutUserInput>;
};
export type QuizAttemptUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.QuizAttemptScalarWhereInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateManyMutationInput, Prisma.QuizAttemptUncheckedUpdateManyWithoutUserInput>;
};
export type QuizAttemptScalarWhereInput = {
    AND?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
    OR?: Prisma.QuizAttemptScalarWhereInput[];
    NOT?: Prisma.QuizAttemptScalarWhereInput | Prisma.QuizAttemptScalarWhereInput[];
    id?: Prisma.StringFilter<"QuizAttempt"> | string;
    quizId?: Prisma.StringFilter<"QuizAttempt"> | string;
    courseId?: Prisma.StringFilter<"QuizAttempt"> | string;
    userId?: Prisma.StringFilter<"QuizAttempt"> | string;
    attemptNo?: Prisma.IntFilter<"QuizAttempt"> | number;
    quizVersion?: Prisma.IntFilter<"QuizAttempt"> | number;
    status?: Prisma.EnumAttemptStatusFilter<"QuizAttempt"> | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonFilter<"QuizAttempt">;
    scorePoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.DecimalNullableFilter<"QuizAttempt"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
    isTeacherPreview?: Prisma.BoolFilter<"QuizAttempt"> | boolean;
    startedAt?: Prisma.DateTimeFilter<"QuizAttempt"> | Date | string;
    submittedAt?: Prisma.DateTimeNullableFilter<"QuizAttempt"> | Date | string | null;
    inProgressGuard?: Prisma.BoolNullableFilter<"QuizAttempt"> | boolean | null;
};
export type QuizAttemptCreateWithoutCourseInput = {
    id?: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    quiz: Prisma.QuizCreateNestedOneWithoutAttemptsInput;
    user: Prisma.UserCreateNestedOneWithoutQuizAttemptsInput;
    answers?: Prisma.QuizAttemptAnswerCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptUncheckedCreateWithoutCourseInput = {
    id?: string;
    quizId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptCreateOrConnectWithoutCourseInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput>;
};
export type QuizAttemptCreateManyCourseInputEnvelope = {
    data: Prisma.QuizAttemptCreateManyCourseInput | Prisma.QuizAttemptCreateManyCourseInput[];
    skipDuplicates?: boolean;
};
export type QuizAttemptUpsertWithWhereUniqueWithoutCourseInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutCourseInput, Prisma.QuizAttemptUncheckedUpdateWithoutCourseInput>;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutCourseInput, Prisma.QuizAttemptUncheckedCreateWithoutCourseInput>;
};
export type QuizAttemptUpdateWithWhereUniqueWithoutCourseInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutCourseInput, Prisma.QuizAttemptUncheckedUpdateWithoutCourseInput>;
};
export type QuizAttemptUpdateManyWithWhereWithoutCourseInput = {
    where: Prisma.QuizAttemptScalarWhereInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateManyMutationInput, Prisma.QuizAttemptUncheckedUpdateManyWithoutCourseInput>;
};
export type QuizAttemptCreateWithoutQuizInput = {
    id?: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    course: Prisma.CourseCreateNestedOneWithoutQuizAttemptsInput;
    user: Prisma.UserCreateNestedOneWithoutQuizAttemptsInput;
    answers?: Prisma.QuizAttemptAnswerCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptUncheckedCreateWithoutQuizInput = {
    id?: string;
    courseId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedCreateNestedManyWithoutAttemptInput;
};
export type QuizAttemptCreateOrConnectWithoutQuizInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput>;
};
export type QuizAttemptCreateManyQuizInputEnvelope = {
    data: Prisma.QuizAttemptCreateManyQuizInput | Prisma.QuizAttemptCreateManyQuizInput[];
    skipDuplicates?: boolean;
};
export type QuizAttemptUpsertWithWhereUniqueWithoutQuizInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutQuizInput, Prisma.QuizAttemptUncheckedUpdateWithoutQuizInput>;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutQuizInput, Prisma.QuizAttemptUncheckedCreateWithoutQuizInput>;
};
export type QuizAttemptUpdateWithWhereUniqueWithoutQuizInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutQuizInput, Prisma.QuizAttemptUncheckedUpdateWithoutQuizInput>;
};
export type QuizAttemptUpdateManyWithWhereWithoutQuizInput = {
    where: Prisma.QuizAttemptScalarWhereInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateManyMutationInput, Prisma.QuizAttemptUncheckedUpdateManyWithoutQuizInput>;
};
export type QuizAttemptCreateWithoutAnswersInput = {
    id?: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
    quiz: Prisma.QuizCreateNestedOneWithoutAttemptsInput;
    course: Prisma.CourseCreateNestedOneWithoutQuizAttemptsInput;
    user: Prisma.UserCreateNestedOneWithoutQuizAttemptsInput;
};
export type QuizAttemptUncheckedCreateWithoutAnswersInput = {
    id?: string;
    quizId: string;
    courseId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
};
export type QuizAttemptCreateOrConnectWithoutAnswersInput = {
    where: Prisma.QuizAttemptWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutAnswersInput, Prisma.QuizAttemptUncheckedCreateWithoutAnswersInput>;
};
export type QuizAttemptUpsertWithoutAnswersInput = {
    update: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutAnswersInput, Prisma.QuizAttemptUncheckedUpdateWithoutAnswersInput>;
    create: Prisma.XOR<Prisma.QuizAttemptCreateWithoutAnswersInput, Prisma.QuizAttemptUncheckedCreateWithoutAnswersInput>;
    where?: Prisma.QuizAttemptWhereInput;
};
export type QuizAttemptUpdateToOneWithWhereWithoutAnswersInput = {
    where?: Prisma.QuizAttemptWhereInput;
    data: Prisma.XOR<Prisma.QuizAttemptUpdateWithoutAnswersInput, Prisma.QuizAttemptUncheckedUpdateWithoutAnswersInput>;
};
export type QuizAttemptUpdateWithoutAnswersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    quiz?: Prisma.QuizUpdateOneRequiredWithoutAttemptsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutQuizAttemptsNestedInput;
};
export type QuizAttemptUncheckedUpdateWithoutAnswersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type QuizAttemptCreateManyUserInput = {
    id?: string;
    quizId: string;
    courseId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
};
export type QuizAttemptUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    quiz?: Prisma.QuizUpdateOneRequiredWithoutAttemptsNestedInput;
    course?: Prisma.CourseUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    answers?: Prisma.QuizAttemptAnswerUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type QuizAttemptCreateManyCourseInput = {
    id?: string;
    quizId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
};
export type QuizAttemptUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    quiz?: Prisma.QuizUpdateOneRequiredWithoutAttemptsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    answers?: Prisma.QuizAttemptAnswerUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateManyWithoutCourseInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    quizId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type QuizAttemptCreateManyQuizInput = {
    id?: string;
    courseId: string;
    userId: string;
    attemptNo?: number;
    quizVersion?: number;
    status?: $Enums.AttemptStatus;
    questionsSnapshot: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    isTeacherPreview?: boolean;
    startedAt?: Date | string;
    submittedAt?: Date | string | null;
    inProgressGuard?: boolean | null;
};
export type QuizAttemptUpdateWithoutQuizInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    course?: Prisma.CourseUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutQuizAttemptsNestedInput;
    answers?: Prisma.QuizAttemptAnswerUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateWithoutQuizInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    answers?: Prisma.QuizAttemptAnswerUncheckedUpdateManyWithoutAttemptNestedInput;
};
export type QuizAttemptUncheckedUpdateManyWithoutQuizInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    courseId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    attemptNo?: Prisma.IntFieldUpdateOperationsInput | number;
    quizVersion?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    questionsSnapshot?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    scorePoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    maxPoints?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    scorePercent?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    isTeacherPreview?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submittedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    inProgressGuard?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
/**
 * Count Type QuizAttemptCountOutputType
 */
export type QuizAttemptCountOutputType = {
    answers: number;
};
export type QuizAttemptCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    answers?: boolean | QuizAttemptCountOutputTypeCountAnswersArgs;
};
/**
 * QuizAttemptCountOutputType without action
 */
export type QuizAttemptCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttemptCountOutputType
     */
    select?: Prisma.QuizAttemptCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * QuizAttemptCountOutputType without action
 */
export type QuizAttemptCountOutputTypeCountAnswersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuizAttemptAnswerWhereInput;
};
export type QuizAttemptSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    quizId?: boolean;
    courseId?: boolean;
    userId?: boolean;
    attemptNo?: boolean;
    quizVersion?: boolean;
    status?: boolean;
    questionsSnapshot?: boolean;
    scorePoints?: boolean;
    maxPoints?: boolean;
    scorePercent?: boolean;
    passed?: boolean;
    isTeacherPreview?: boolean;
    startedAt?: boolean;
    submittedAt?: boolean;
    inProgressGuard?: boolean;
    quiz?: boolean | Prisma.QuizDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    answers?: boolean | Prisma.QuizAttempt$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.QuizAttemptCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["quizAttempt"]>;
export type QuizAttemptSelectScalar = {
    id?: boolean;
    quizId?: boolean;
    courseId?: boolean;
    userId?: boolean;
    attemptNo?: boolean;
    quizVersion?: boolean;
    status?: boolean;
    questionsSnapshot?: boolean;
    scorePoints?: boolean;
    maxPoints?: boolean;
    scorePercent?: boolean;
    passed?: boolean;
    isTeacherPreview?: boolean;
    startedAt?: boolean;
    submittedAt?: boolean;
    inProgressGuard?: boolean;
};
export type QuizAttemptOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "quizId" | "courseId" | "userId" | "attemptNo" | "quizVersion" | "status" | "questionsSnapshot" | "scorePoints" | "maxPoints" | "scorePercent" | "passed" | "isTeacherPreview" | "startedAt" | "submittedAt" | "inProgressGuard", ExtArgs["result"]["quizAttempt"]>;
export type QuizAttemptInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    quiz?: boolean | Prisma.QuizDefaultArgs<ExtArgs>;
    course?: boolean | Prisma.CourseDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    answers?: boolean | Prisma.QuizAttempt$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.QuizAttemptCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $QuizAttemptPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QuizAttempt";
    objects: {
        quiz: Prisma.$QuizPayload<ExtArgs>;
        course: Prisma.$CoursePayload<ExtArgs>;
        user: Prisma.$UserPayload<ExtArgs>;
        answers: Prisma.$QuizAttemptAnswerPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        quizId: string;
        courseId: string;
        userId: string;
        attemptNo: number;
        quizVersion: number;
        status: $Enums.AttemptStatus;
        questionsSnapshot: runtime.JsonValue;
        scorePoints: runtime.Decimal | null;
        maxPoints: runtime.Decimal | null;
        scorePercent: runtime.Decimal | null;
        passed: boolean | null;
        /**
         * Teacher previews are kept out of analytics (#8).
         */
        isTeacherPreview: boolean;
        startedAt: Date;
        submittedAt: Date | null;
        /**
         * 1 while IN_PROGRESS → a double-click on "Start" can't open two attempts.
         */
        inProgressGuard: boolean | null;
    }, ExtArgs["result"]["quizAttempt"]>;
    composites: {};
};
export type QuizAttemptGetPayload<S extends boolean | null | undefined | QuizAttemptDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload, S>;
export type QuizAttemptCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QuizAttemptFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QuizAttemptCountAggregateInputType | true;
};
export interface QuizAttemptDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QuizAttempt'];
        meta: {
            name: 'QuizAttempt';
        };
    };
    /**
     * Find zero or one QuizAttempt that matches the filter.
     * @param {QuizAttemptFindUniqueArgs} args - Arguments to find a QuizAttempt
     * @example
     * // Get one QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QuizAttemptFindUniqueArgs>(args: Prisma.SelectSubset<T, QuizAttemptFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one QuizAttempt that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {QuizAttemptFindUniqueOrThrowArgs} args - Arguments to find a QuizAttempt
     * @example
     * // Get one QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QuizAttemptFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QuizAttemptFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first QuizAttempt that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptFindFirstArgs} args - Arguments to find a QuizAttempt
     * @example
     * // Get one QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QuizAttemptFindFirstArgs>(args?: Prisma.SelectSubset<T, QuizAttemptFindFirstArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first QuizAttempt that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptFindFirstOrThrowArgs} args - Arguments to find a QuizAttempt
     * @example
     * // Get one QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QuizAttemptFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QuizAttemptFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more QuizAttempts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all QuizAttempts
     * const quizAttempts = await prisma.quizAttempt.findMany()
     *
     * // Get first 10 QuizAttempts
     * const quizAttempts = await prisma.quizAttempt.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const quizAttemptWithIdOnly = await prisma.quizAttempt.findMany({ select: { id: true } })
     *
     */
    findMany<T extends QuizAttemptFindManyArgs>(args?: Prisma.SelectSubset<T, QuizAttemptFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a QuizAttempt.
     * @param {QuizAttemptCreateArgs} args - Arguments to create a QuizAttempt.
     * @example
     * // Create one QuizAttempt
     * const QuizAttempt = await prisma.quizAttempt.create({
     *   data: {
     *     // ... data to create a QuizAttempt
     *   }
     * })
     *
     */
    create<T extends QuizAttemptCreateArgs>(args: Prisma.SelectSubset<T, QuizAttemptCreateArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many QuizAttempts.
     * @param {QuizAttemptCreateManyArgs} args - Arguments to create many QuizAttempts.
     * @example
     * // Create many QuizAttempts
     * const quizAttempt = await prisma.quizAttempt.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends QuizAttemptCreateManyArgs>(args?: Prisma.SelectSubset<T, QuizAttemptCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a QuizAttempt.
     * @param {QuizAttemptDeleteArgs} args - Arguments to delete one QuizAttempt.
     * @example
     * // Delete one QuizAttempt
     * const QuizAttempt = await prisma.quizAttempt.delete({
     *   where: {
     *     // ... filter to delete one QuizAttempt
     *   }
     * })
     *
     */
    delete<T extends QuizAttemptDeleteArgs>(args: Prisma.SelectSubset<T, QuizAttemptDeleteArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one QuizAttempt.
     * @param {QuizAttemptUpdateArgs} args - Arguments to update one QuizAttempt.
     * @example
     * // Update one QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends QuizAttemptUpdateArgs>(args: Prisma.SelectSubset<T, QuizAttemptUpdateArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more QuizAttempts.
     * @param {QuizAttemptDeleteManyArgs} args - Arguments to filter QuizAttempts to delete.
     * @example
     * // Delete a few QuizAttempts
     * const { count } = await prisma.quizAttempt.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends QuizAttemptDeleteManyArgs>(args?: Prisma.SelectSubset<T, QuizAttemptDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more QuizAttempts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many QuizAttempts
     * const quizAttempt = await prisma.quizAttempt.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends QuizAttemptUpdateManyArgs>(args: Prisma.SelectSubset<T, QuizAttemptUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one QuizAttempt.
     * @param {QuizAttemptUpsertArgs} args - Arguments to update or create a QuizAttempt.
     * @example
     * // Update or create a QuizAttempt
     * const quizAttempt = await prisma.quizAttempt.upsert({
     *   create: {
     *     // ... data to create a QuizAttempt
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the QuizAttempt we want to update
     *   }
     * })
     */
    upsert<T extends QuizAttemptUpsertArgs>(args: Prisma.SelectSubset<T, QuizAttemptUpsertArgs<ExtArgs>>): Prisma.Prisma__QuizAttemptClient<runtime.Types.Result.GetResult<Prisma.$QuizAttemptPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of QuizAttempts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptCountArgs} args - Arguments to filter QuizAttempts to count.
     * @example
     * // Count the number of QuizAttempts
     * const count = await prisma.quizAttempt.count({
     *   where: {
     *     // ... the filter for the QuizAttempts we want to count
     *   }
     * })
    **/
    count<T extends QuizAttemptCountArgs>(args?: Prisma.Subset<T, QuizAttemptCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QuizAttemptCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a QuizAttempt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends QuizAttemptAggregateArgs>(args: Prisma.Subset<T, QuizAttemptAggregateArgs>): Prisma.PrismaPromise<GetQuizAttemptAggregateType<T>>;
    /**
     * Group by QuizAttempt.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuizAttemptGroupByArgs} args - Group by arguments.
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
    groupBy<T extends QuizAttemptGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QuizAttemptGroupByArgs['orderBy'];
    } : {
        orderBy?: QuizAttemptGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QuizAttemptGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuizAttemptGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the QuizAttempt model
     */
    readonly fields: QuizAttemptFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for QuizAttempt.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__QuizAttemptClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    quiz<T extends Prisma.QuizDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuizDefaultArgs<ExtArgs>>): Prisma.Prisma__QuizClient<runtime.Types.Result.GetResult<Prisma.$QuizPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    course<T extends Prisma.CourseDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CourseDefaultArgs<ExtArgs>>): Prisma.Prisma__CourseClient<runtime.Types.Result.GetResult<Prisma.$CoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    answers<T extends Prisma.QuizAttempt$answersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuizAttempt$answersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuizAttemptAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the QuizAttempt model
 */
export interface QuizAttemptFieldRefs {
    readonly id: Prisma.FieldRef<"QuizAttempt", 'String'>;
    readonly quizId: Prisma.FieldRef<"QuizAttempt", 'String'>;
    readonly courseId: Prisma.FieldRef<"QuizAttempt", 'String'>;
    readonly userId: Prisma.FieldRef<"QuizAttempt", 'String'>;
    readonly attemptNo: Prisma.FieldRef<"QuizAttempt", 'Int'>;
    readonly quizVersion: Prisma.FieldRef<"QuizAttempt", 'Int'>;
    readonly status: Prisma.FieldRef<"QuizAttempt", 'AttemptStatus'>;
    readonly questionsSnapshot: Prisma.FieldRef<"QuizAttempt", 'Json'>;
    readonly scorePoints: Prisma.FieldRef<"QuizAttempt", 'Decimal'>;
    readonly maxPoints: Prisma.FieldRef<"QuizAttempt", 'Decimal'>;
    readonly scorePercent: Prisma.FieldRef<"QuizAttempt", 'Decimal'>;
    readonly passed: Prisma.FieldRef<"QuizAttempt", 'Boolean'>;
    readonly isTeacherPreview: Prisma.FieldRef<"QuizAttempt", 'Boolean'>;
    readonly startedAt: Prisma.FieldRef<"QuizAttempt", 'DateTime'>;
    readonly submittedAt: Prisma.FieldRef<"QuizAttempt", 'DateTime'>;
    readonly inProgressGuard: Prisma.FieldRef<"QuizAttempt", 'Boolean'>;
}
/**
 * QuizAttempt findUnique
 */
export type QuizAttemptFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter, which QuizAttempt to fetch.
     */
    where: Prisma.QuizAttemptWhereUniqueInput;
};
/**
 * QuizAttempt findUniqueOrThrow
 */
export type QuizAttemptFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter, which QuizAttempt to fetch.
     */
    where: Prisma.QuizAttemptWhereUniqueInput;
};
/**
 * QuizAttempt findFirst
 */
export type QuizAttemptFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter, which QuizAttempt to fetch.
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QuizAttempts to fetch.
     */
    orderBy?: Prisma.QuizAttemptOrderByWithRelationInput | Prisma.QuizAttemptOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QuizAttempts.
     */
    cursor?: Prisma.QuizAttemptWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QuizAttempts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QuizAttempts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QuizAttempts.
     */
    distinct?: Prisma.QuizAttemptScalarFieldEnum | Prisma.QuizAttemptScalarFieldEnum[];
};
/**
 * QuizAttempt findFirstOrThrow
 */
export type QuizAttemptFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter, which QuizAttempt to fetch.
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QuizAttempts to fetch.
     */
    orderBy?: Prisma.QuizAttemptOrderByWithRelationInput | Prisma.QuizAttemptOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QuizAttempts.
     */
    cursor?: Prisma.QuizAttemptWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QuizAttempts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QuizAttempts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QuizAttempts.
     */
    distinct?: Prisma.QuizAttemptScalarFieldEnum | Prisma.QuizAttemptScalarFieldEnum[];
};
/**
 * QuizAttempt findMany
 */
export type QuizAttemptFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter, which QuizAttempts to fetch.
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QuizAttempts to fetch.
     */
    orderBy?: Prisma.QuizAttemptOrderByWithRelationInput | Prisma.QuizAttemptOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing QuizAttempts.
     */
    cursor?: Prisma.QuizAttemptWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QuizAttempts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QuizAttempts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QuizAttempts.
     */
    distinct?: Prisma.QuizAttemptScalarFieldEnum | Prisma.QuizAttemptScalarFieldEnum[];
};
/**
 * QuizAttempt create
 */
export type QuizAttemptCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * The data needed to create a QuizAttempt.
     */
    data: Prisma.XOR<Prisma.QuizAttemptCreateInput, Prisma.QuizAttemptUncheckedCreateInput>;
};
/**
 * QuizAttempt createMany
 */
export type QuizAttemptCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many QuizAttempts.
     */
    data: Prisma.QuizAttemptCreateManyInput | Prisma.QuizAttemptCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * QuizAttempt update
 */
export type QuizAttemptUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * The data needed to update a QuizAttempt.
     */
    data: Prisma.XOR<Prisma.QuizAttemptUpdateInput, Prisma.QuizAttemptUncheckedUpdateInput>;
    /**
     * Choose, which QuizAttempt to update.
     */
    where: Prisma.QuizAttemptWhereUniqueInput;
};
/**
 * QuizAttempt updateMany
 */
export type QuizAttemptUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update QuizAttempts.
     */
    data: Prisma.XOR<Prisma.QuizAttemptUpdateManyMutationInput, Prisma.QuizAttemptUncheckedUpdateManyInput>;
    /**
     * Filter which QuizAttempts to update
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * Limit how many QuizAttempts to update.
     */
    limit?: number;
};
/**
 * QuizAttempt upsert
 */
export type QuizAttemptUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * The filter to search for the QuizAttempt to update in case it exists.
     */
    where: Prisma.QuizAttemptWhereUniqueInput;
    /**
     * In case the QuizAttempt found by the `where` argument doesn't exist, create a new QuizAttempt with this data.
     */
    create: Prisma.XOR<Prisma.QuizAttemptCreateInput, Prisma.QuizAttemptUncheckedCreateInput>;
    /**
     * In case the QuizAttempt was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.QuizAttemptUpdateInput, Prisma.QuizAttemptUncheckedUpdateInput>;
};
/**
 * QuizAttempt delete
 */
export type QuizAttemptDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
    /**
     * Filter which QuizAttempt to delete.
     */
    where: Prisma.QuizAttemptWhereUniqueInput;
};
/**
 * QuizAttempt deleteMany
 */
export type QuizAttemptDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which QuizAttempts to delete
     */
    where?: Prisma.QuizAttemptWhereInput;
    /**
     * Limit how many QuizAttempts to delete.
     */
    limit?: number;
};
/**
 * QuizAttempt.answers
 */
export type QuizAttempt$answersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttemptAnswer
     */
    select?: Prisma.QuizAttemptAnswerSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttemptAnswer
     */
    omit?: Prisma.QuizAttemptAnswerOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptAnswerInclude<ExtArgs> | null;
    where?: Prisma.QuizAttemptAnswerWhereInput;
    orderBy?: Prisma.QuizAttemptAnswerOrderByWithRelationInput | Prisma.QuizAttemptAnswerOrderByWithRelationInput[];
    cursor?: Prisma.QuizAttemptAnswerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuizAttemptAnswerScalarFieldEnum | Prisma.QuizAttemptAnswerScalarFieldEnum[];
};
/**
 * QuizAttempt without action
 */
export type QuizAttemptDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuizAttempt
     */
    select?: Prisma.QuizAttemptSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuizAttempt
     */
    omit?: Prisma.QuizAttemptOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuizAttemptInclude<ExtArgs> | null;
};
