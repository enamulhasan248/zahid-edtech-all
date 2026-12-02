import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.ts";
import type * as Prisma from "../internal/prismaNamespace.ts";
/**
 * Model TransactionLog
 * Financial transaction log: an append-only, balanced journal. Each row moves
 * `amount` from credit_account to debit_account, so every row balances by
 * construction and account balances are plain sums. Written only by triggers
 * on payments, refunds, teacher_earnings and teacher_payouts. txn_ref makes
 * every posting idempotent.
 */
export type TransactionLogModel = runtime.Types.Result.DefaultSelection<Prisma.$TransactionLogPayload>;
export type AggregateTransactionLog = {
    _count: TransactionLogCountAggregateOutputType | null;
    _avg: TransactionLogAvgAggregateOutputType | null;
    _sum: TransactionLogSumAggregateOutputType | null;
    _min: TransactionLogMinAggregateOutputType | null;
    _max: TransactionLogMaxAggregateOutputType | null;
};
export type TransactionLogAvgAggregateOutputType = {
    id: number | null;
    amount: runtime.Decimal | null;
};
export type TransactionLogSumAggregateOutputType = {
    id: bigint | null;
    amount: runtime.Decimal | null;
};
export type TransactionLogMinAggregateOutputType = {
    id: bigint | null;
    txnRef: string | null;
    txnType: $Enums.TxnType | null;
    debitAccount: $Enums.LedgerAccount | null;
    creditAccount: $Enums.LedgerAccount | null;
    teacherId: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    orderId: string | null;
    paymentId: string | null;
    refundId: string | null;
    earningId: string | null;
    payoutId: string | null;
    courseId: string | null;
    studentId: string | null;
    memo: string | null;
    actorUserId: string | null;
    requestId: string | null;
    occurredAt: Date | null;
};
export type TransactionLogMaxAggregateOutputType = {
    id: bigint | null;
    txnRef: string | null;
    txnType: $Enums.TxnType | null;
    debitAccount: $Enums.LedgerAccount | null;
    creditAccount: $Enums.LedgerAccount | null;
    teacherId: string | null;
    amount: runtime.Decimal | null;
    currency: string | null;
    orderId: string | null;
    paymentId: string | null;
    refundId: string | null;
    earningId: string | null;
    payoutId: string | null;
    courseId: string | null;
    studentId: string | null;
    memo: string | null;
    actorUserId: string | null;
    requestId: string | null;
    occurredAt: Date | null;
};
export type TransactionLogCountAggregateOutputType = {
    id: number;
    txnRef: number;
    txnType: number;
    debitAccount: number;
    creditAccount: number;
    teacherId: number;
    amount: number;
    currency: number;
    orderId: number;
    paymentId: number;
    refundId: number;
    earningId: number;
    payoutId: number;
    courseId: number;
    studentId: number;
    memo: number;
    actorUserId: number;
    requestId: number;
    occurredAt: number;
    _all: number;
};
export type TransactionLogAvgAggregateInputType = {
    id?: true;
    amount?: true;
};
export type TransactionLogSumAggregateInputType = {
    id?: true;
    amount?: true;
};
export type TransactionLogMinAggregateInputType = {
    id?: true;
    txnRef?: true;
    txnType?: true;
    debitAccount?: true;
    creditAccount?: true;
    teacherId?: true;
    amount?: true;
    currency?: true;
    orderId?: true;
    paymentId?: true;
    refundId?: true;
    earningId?: true;
    payoutId?: true;
    courseId?: true;
    studentId?: true;
    memo?: true;
    actorUserId?: true;
    requestId?: true;
    occurredAt?: true;
};
export type TransactionLogMaxAggregateInputType = {
    id?: true;
    txnRef?: true;
    txnType?: true;
    debitAccount?: true;
    creditAccount?: true;
    teacherId?: true;
    amount?: true;
    currency?: true;
    orderId?: true;
    paymentId?: true;
    refundId?: true;
    earningId?: true;
    payoutId?: true;
    courseId?: true;
    studentId?: true;
    memo?: true;
    actorUserId?: true;
    requestId?: true;
    occurredAt?: true;
};
export type TransactionLogCountAggregateInputType = {
    id?: true;
    txnRef?: true;
    txnType?: true;
    debitAccount?: true;
    creditAccount?: true;
    teacherId?: true;
    amount?: true;
    currency?: true;
    orderId?: true;
    paymentId?: true;
    refundId?: true;
    earningId?: true;
    payoutId?: true;
    courseId?: true;
    studentId?: true;
    memo?: true;
    actorUserId?: true;
    requestId?: true;
    occurredAt?: true;
    _all?: true;
};
export type TransactionLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionLog to aggregate.
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TransactionLogs to fetch.
     */
    orderBy?: Prisma.TransactionLogOrderByWithRelationInput | Prisma.TransactionLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TransactionLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TransactionLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TransactionLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TransactionLogs
    **/
    _count?: true | TransactionLogCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TransactionLogAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TransactionLogSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TransactionLogMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TransactionLogMaxAggregateInputType;
};
export type GetTransactionLogAggregateType<T extends TransactionLogAggregateArgs> = {
    [P in keyof T & keyof AggregateTransactionLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTransactionLog[P]> : Prisma.GetScalarType<T[P], AggregateTransactionLog[P]>;
};
export type TransactionLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionLogWhereInput;
    orderBy?: Prisma.TransactionLogOrderByWithAggregationInput | Prisma.TransactionLogOrderByWithAggregationInput[];
    by: Prisma.TransactionLogScalarFieldEnum[] | Prisma.TransactionLogScalarFieldEnum;
    having?: Prisma.TransactionLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TransactionLogCountAggregateInputType | true;
    _avg?: TransactionLogAvgAggregateInputType;
    _sum?: TransactionLogSumAggregateInputType;
    _min?: TransactionLogMinAggregateInputType;
    _max?: TransactionLogMaxAggregateInputType;
};
export type TransactionLogGroupByOutputType = {
    id: bigint;
    txnRef: string;
    txnType: $Enums.TxnType;
    debitAccount: $Enums.LedgerAccount;
    creditAccount: $Enums.LedgerAccount;
    teacherId: string | null;
    amount: runtime.Decimal;
    currency: string;
    orderId: string | null;
    paymentId: string | null;
    refundId: string | null;
    earningId: string | null;
    payoutId: string | null;
    courseId: string | null;
    studentId: string | null;
    memo: string | null;
    actorUserId: string | null;
    requestId: string | null;
    occurredAt: Date;
    _count: TransactionLogCountAggregateOutputType | null;
    _avg: TransactionLogAvgAggregateOutputType | null;
    _sum: TransactionLogSumAggregateOutputType | null;
    _min: TransactionLogMinAggregateOutputType | null;
    _max: TransactionLogMaxAggregateOutputType | null;
};
export type GetTransactionLogGroupByPayload<T extends TransactionLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TransactionLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TransactionLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TransactionLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TransactionLogGroupByOutputType[P]>;
}>>;
export type TransactionLogWhereInput = {
    AND?: Prisma.TransactionLogWhereInput | Prisma.TransactionLogWhereInput[];
    OR?: Prisma.TransactionLogWhereInput[];
    NOT?: Prisma.TransactionLogWhereInput | Prisma.TransactionLogWhereInput[];
    id?: Prisma.BigIntFilter<"TransactionLog"> | bigint | number;
    txnRef?: Prisma.StringFilter<"TransactionLog"> | string;
    txnType?: Prisma.EnumTxnTypeFilter<"TransactionLog"> | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFilter<"TransactionLog"> | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFilter<"TransactionLog"> | $Enums.LedgerAccount;
    teacherId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    amount?: Prisma.DecimalFilter<"TransactionLog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"TransactionLog"> | string;
    orderId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    paymentId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    refundId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    earningId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    payoutId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    courseId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    studentId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    memo?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    actorUserId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    requestId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    occurredAt?: Prisma.DateTimeFilter<"TransactionLog"> | Date | string;
};
export type TransactionLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    txnRef?: Prisma.SortOrder;
    txnType?: Prisma.SortOrder;
    debitAccount?: Prisma.SortOrder;
    creditAccount?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    orderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    paymentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundId?: Prisma.SortOrderInput | Prisma.SortOrder;
    earningId?: Prisma.SortOrderInput | Prisma.SortOrder;
    payoutId?: Prisma.SortOrderInput | Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    studentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    memo?: Prisma.SortOrderInput | Prisma.SortOrder;
    actorUserId?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
    _relevance?: Prisma.TransactionLogOrderByRelevanceInput;
};
export type TransactionLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    txnRef?: string;
    AND?: Prisma.TransactionLogWhereInput | Prisma.TransactionLogWhereInput[];
    OR?: Prisma.TransactionLogWhereInput[];
    NOT?: Prisma.TransactionLogWhereInput | Prisma.TransactionLogWhereInput[];
    txnType?: Prisma.EnumTxnTypeFilter<"TransactionLog"> | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFilter<"TransactionLog"> | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFilter<"TransactionLog"> | $Enums.LedgerAccount;
    teacherId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    amount?: Prisma.DecimalFilter<"TransactionLog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFilter<"TransactionLog"> | string;
    orderId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    paymentId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    refundId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    earningId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    payoutId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    courseId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    studentId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    memo?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    actorUserId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    requestId?: Prisma.StringNullableFilter<"TransactionLog"> | string | null;
    occurredAt?: Prisma.DateTimeFilter<"TransactionLog"> | Date | string;
}, "id" | "txnRef">;
export type TransactionLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    txnRef?: Prisma.SortOrder;
    txnType?: Prisma.SortOrder;
    debitAccount?: Prisma.SortOrder;
    creditAccount?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    orderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    paymentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    refundId?: Prisma.SortOrderInput | Prisma.SortOrder;
    earningId?: Prisma.SortOrderInput | Prisma.SortOrder;
    payoutId?: Prisma.SortOrderInput | Prisma.SortOrder;
    courseId?: Prisma.SortOrderInput | Prisma.SortOrder;
    studentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    memo?: Prisma.SortOrderInput | Prisma.SortOrder;
    actorUserId?: Prisma.SortOrderInput | Prisma.SortOrder;
    requestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
    _count?: Prisma.TransactionLogCountOrderByAggregateInput;
    _avg?: Prisma.TransactionLogAvgOrderByAggregateInput;
    _max?: Prisma.TransactionLogMaxOrderByAggregateInput;
    _min?: Prisma.TransactionLogMinOrderByAggregateInput;
    _sum?: Prisma.TransactionLogSumOrderByAggregateInput;
};
export type TransactionLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.TransactionLogScalarWhereWithAggregatesInput | Prisma.TransactionLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.TransactionLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TransactionLogScalarWhereWithAggregatesInput | Prisma.TransactionLogScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"TransactionLog"> | bigint | number;
    txnRef?: Prisma.StringWithAggregatesFilter<"TransactionLog"> | string;
    txnType?: Prisma.EnumTxnTypeWithAggregatesFilter<"TransactionLog"> | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountWithAggregatesFilter<"TransactionLog"> | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountWithAggregatesFilter<"TransactionLog"> | $Enums.LedgerAccount;
    teacherId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    amount?: Prisma.DecimalWithAggregatesFilter<"TransactionLog"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringWithAggregatesFilter<"TransactionLog"> | string;
    orderId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    paymentId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    refundId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    earningId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    payoutId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    courseId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    studentId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    memo?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    actorUserId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    requestId?: Prisma.StringNullableWithAggregatesFilter<"TransactionLog"> | string | null;
    occurredAt?: Prisma.DateTimeWithAggregatesFilter<"TransactionLog"> | Date | string;
};
export type TransactionLogCreateInput = {
    id?: bigint | number;
    txnRef: string;
    txnType: $Enums.TxnType;
    debitAccount: $Enums.LedgerAccount;
    creditAccount: $Enums.LedgerAccount;
    teacherId?: string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    orderId?: string | null;
    paymentId?: string | null;
    refundId?: string | null;
    earningId?: string | null;
    payoutId?: string | null;
    courseId?: string | null;
    studentId?: string | null;
    memo?: string | null;
    actorUserId?: string | null;
    requestId?: string | null;
    occurredAt?: Date | string;
};
export type TransactionLogUncheckedCreateInput = {
    id?: bigint | number;
    txnRef: string;
    txnType: $Enums.TxnType;
    debitAccount: $Enums.LedgerAccount;
    creditAccount: $Enums.LedgerAccount;
    teacherId?: string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    orderId?: string | null;
    paymentId?: string | null;
    refundId?: string | null;
    earningId?: string | null;
    payoutId?: string | null;
    courseId?: string | null;
    studentId?: string | null;
    memo?: string | null;
    actorUserId?: string | null;
    requestId?: string | null;
    occurredAt?: Date | string;
};
export type TransactionLogUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    txnRef?: Prisma.StringFieldUpdateOperationsInput | string;
    txnType?: Prisma.EnumTxnTypeFieldUpdateOperationsInput | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    teacherId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    earningId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payoutId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    studentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    memo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    actorUserId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionLogUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    txnRef?: Prisma.StringFieldUpdateOperationsInput | string;
    txnType?: Prisma.EnumTxnTypeFieldUpdateOperationsInput | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    teacherId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    earningId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payoutId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    studentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    memo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    actorUserId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionLogCreateManyInput = {
    id?: bigint | number;
    txnRef: string;
    txnType: $Enums.TxnType;
    debitAccount: $Enums.LedgerAccount;
    creditAccount: $Enums.LedgerAccount;
    teacherId?: string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: string;
    orderId?: string | null;
    paymentId?: string | null;
    refundId?: string | null;
    earningId?: string | null;
    payoutId?: string | null;
    courseId?: string | null;
    studentId?: string | null;
    memo?: string | null;
    actorUserId?: string | null;
    requestId?: string | null;
    occurredAt?: Date | string;
};
export type TransactionLogUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    txnRef?: Prisma.StringFieldUpdateOperationsInput | string;
    txnType?: Prisma.EnumTxnTypeFieldUpdateOperationsInput | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    teacherId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    earningId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payoutId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    studentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    memo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    actorUserId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionLogUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    txnRef?: Prisma.StringFieldUpdateOperationsInput | string;
    txnType?: Prisma.EnumTxnTypeFieldUpdateOperationsInput | $Enums.TxnType;
    debitAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    creditAccount?: Prisma.EnumLedgerAccountFieldUpdateOperationsInput | $Enums.LedgerAccount;
    teacherId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paymentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    refundId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    earningId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    payoutId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    courseId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    studentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    memo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    actorUserId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    occurredAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionLogOrderByRelevanceInput = {
    fields: Prisma.TransactionLogOrderByRelevanceFieldEnum | Prisma.TransactionLogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type TransactionLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    txnRef?: Prisma.SortOrder;
    txnType?: Prisma.SortOrder;
    debitAccount?: Prisma.SortOrder;
    creditAccount?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    earningId?: Prisma.SortOrder;
    payoutId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    actorUserId?: Prisma.SortOrder;
    requestId?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type TransactionLogAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type TransactionLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    txnRef?: Prisma.SortOrder;
    txnType?: Prisma.SortOrder;
    debitAccount?: Prisma.SortOrder;
    creditAccount?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    earningId?: Prisma.SortOrder;
    payoutId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    actorUserId?: Prisma.SortOrder;
    requestId?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type TransactionLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    txnRef?: Prisma.SortOrder;
    txnType?: Prisma.SortOrder;
    debitAccount?: Prisma.SortOrder;
    creditAccount?: Prisma.SortOrder;
    teacherId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    refundId?: Prisma.SortOrder;
    earningId?: Prisma.SortOrder;
    payoutId?: Prisma.SortOrder;
    courseId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    memo?: Prisma.SortOrder;
    actorUserId?: Prisma.SortOrder;
    requestId?: Prisma.SortOrder;
    occurredAt?: Prisma.SortOrder;
};
export type TransactionLogSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type EnumTxnTypeFieldUpdateOperationsInput = {
    set?: $Enums.TxnType;
};
export type EnumLedgerAccountFieldUpdateOperationsInput = {
    set?: $Enums.LedgerAccount;
};
export type TransactionLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    txnRef?: boolean;
    txnType?: boolean;
    debitAccount?: boolean;
    creditAccount?: boolean;
    teacherId?: boolean;
    amount?: boolean;
    currency?: boolean;
    orderId?: boolean;
    paymentId?: boolean;
    refundId?: boolean;
    earningId?: boolean;
    payoutId?: boolean;
    courseId?: boolean;
    studentId?: boolean;
    memo?: boolean;
    actorUserId?: boolean;
    requestId?: boolean;
    occurredAt?: boolean;
}, ExtArgs["result"]["transactionLog"]>;
export type TransactionLogSelectScalar = {
    id?: boolean;
    txnRef?: boolean;
    txnType?: boolean;
    debitAccount?: boolean;
    creditAccount?: boolean;
    teacherId?: boolean;
    amount?: boolean;
    currency?: boolean;
    orderId?: boolean;
    paymentId?: boolean;
    refundId?: boolean;
    earningId?: boolean;
    payoutId?: boolean;
    courseId?: boolean;
    studentId?: boolean;
    memo?: boolean;
    actorUserId?: boolean;
    requestId?: boolean;
    occurredAt?: boolean;
};
export type TransactionLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "txnRef" | "txnType" | "debitAccount" | "creditAccount" | "teacherId" | "amount" | "currency" | "orderId" | "paymentId" | "refundId" | "earningId" | "payoutId" | "courseId" | "studentId" | "memo" | "actorUserId" | "requestId" | "occurredAt", ExtArgs["result"]["transactionLog"]>;
export type $TransactionLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TransactionLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        txnRef: string;
        txnType: $Enums.TxnType;
        debitAccount: $Enums.LedgerAccount;
        creditAccount: $Enums.LedgerAccount;
        /**
         * Set when either side is TEACHER_PAYABLE.
         */
        teacherId: string | null;
        amount: runtime.Decimal;
        currency: string;
        orderId: string | null;
        paymentId: string | null;
        refundId: string | null;
        earningId: string | null;
        payoutId: string | null;
        courseId: string | null;
        studentId: string | null;
        memo: string | null;
        actorUserId: string | null;
        requestId: string | null;
        occurredAt: Date;
    }, ExtArgs["result"]["transactionLog"]>;
    composites: {};
};
export type TransactionLogGetPayload<S extends boolean | null | undefined | TransactionLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload, S>;
export type TransactionLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TransactionLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TransactionLogCountAggregateInputType | true;
};
export interface TransactionLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TransactionLog'];
        meta: {
            name: 'TransactionLog';
        };
    };
    /**
     * Find zero or one TransactionLog that matches the filter.
     * @param {TransactionLogFindUniqueArgs} args - Arguments to find a TransactionLog
     * @example
     * // Get one TransactionLog
     * const transactionLog = await prisma.transactionLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionLogFindUniqueArgs>(args: Prisma.SelectSubset<T, TransactionLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TransactionLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionLogFindUniqueOrThrowArgs} args - Arguments to find a TransactionLog
     * @example
     * // Get one TransactionLog
     * const transactionLog = await prisma.transactionLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TransactionLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TransactionLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogFindFirstArgs} args - Arguments to find a TransactionLog
     * @example
     * // Get one TransactionLog
     * const transactionLog = await prisma.transactionLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionLogFindFirstArgs>(args?: Prisma.SelectSubset<T, TransactionLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TransactionLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogFindFirstOrThrowArgs} args - Arguments to find a TransactionLog
     * @example
     * // Get one TransactionLog
     * const transactionLog = await prisma.transactionLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TransactionLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TransactionLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransactionLogs
     * const transactionLogs = await prisma.transactionLog.findMany()
     *
     * // Get first 10 TransactionLogs
     * const transactionLogs = await prisma.transactionLog.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const transactionLogWithIdOnly = await prisma.transactionLog.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TransactionLogFindManyArgs>(args?: Prisma.SelectSubset<T, TransactionLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TransactionLog.
     * @param {TransactionLogCreateArgs} args - Arguments to create a TransactionLog.
     * @example
     * // Create one TransactionLog
     * const TransactionLog = await prisma.transactionLog.create({
     *   data: {
     *     // ... data to create a TransactionLog
     *   }
     * })
     *
     */
    create<T extends TransactionLogCreateArgs>(args: Prisma.SelectSubset<T, TransactionLogCreateArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TransactionLogs.
     * @param {TransactionLogCreateManyArgs} args - Arguments to create many TransactionLogs.
     * @example
     * // Create many TransactionLogs
     * const transactionLog = await prisma.transactionLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TransactionLogCreateManyArgs>(args?: Prisma.SelectSubset<T, TransactionLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a TransactionLog.
     * @param {TransactionLogDeleteArgs} args - Arguments to delete one TransactionLog.
     * @example
     * // Delete one TransactionLog
     * const TransactionLog = await prisma.transactionLog.delete({
     *   where: {
     *     // ... filter to delete one TransactionLog
     *   }
     * })
     *
     */
    delete<T extends TransactionLogDeleteArgs>(args: Prisma.SelectSubset<T, TransactionLogDeleteArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TransactionLog.
     * @param {TransactionLogUpdateArgs} args - Arguments to update one TransactionLog.
     * @example
     * // Update one TransactionLog
     * const transactionLog = await prisma.transactionLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TransactionLogUpdateArgs>(args: Prisma.SelectSubset<T, TransactionLogUpdateArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TransactionLogs.
     * @param {TransactionLogDeleteManyArgs} args - Arguments to filter TransactionLogs to delete.
     * @example
     * // Delete a few TransactionLogs
     * const { count } = await prisma.transactionLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TransactionLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, TransactionLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TransactionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransactionLogs
     * const transactionLog = await prisma.transactionLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TransactionLogUpdateManyArgs>(args: Prisma.SelectSubset<T, TransactionLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one TransactionLog.
     * @param {TransactionLogUpsertArgs} args - Arguments to update or create a TransactionLog.
     * @example
     * // Update or create a TransactionLog
     * const transactionLog = await prisma.transactionLog.upsert({
     *   create: {
     *     // ... data to create a TransactionLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransactionLog we want to update
     *   }
     * })
     */
    upsert<T extends TransactionLogUpsertArgs>(args: Prisma.SelectSubset<T, TransactionLogUpsertArgs<ExtArgs>>): Prisma.Prisma__TransactionLogClient<runtime.Types.Result.GetResult<Prisma.$TransactionLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TransactionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogCountArgs} args - Arguments to filter TransactionLogs to count.
     * @example
     * // Count the number of TransactionLogs
     * const count = await prisma.transactionLog.count({
     *   where: {
     *     // ... the filter for the TransactionLogs we want to count
     *   }
     * })
    **/
    count<T extends TransactionLogCountArgs>(args?: Prisma.Subset<T, TransactionLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TransactionLogCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TransactionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TransactionLogAggregateArgs>(args: Prisma.Subset<T, TransactionLogAggregateArgs>): Prisma.PrismaPromise<GetTransactionLogAggregateType<T>>;
    /**
     * Group by TransactionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionLogGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TransactionLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TransactionLogGroupByArgs['orderBy'];
    } : {
        orderBy?: TransactionLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TransactionLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TransactionLog model
     */
    readonly fields: TransactionLogFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TransactionLog.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TransactionLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the TransactionLog model
 */
export interface TransactionLogFieldRefs {
    readonly id: Prisma.FieldRef<"TransactionLog", 'BigInt'>;
    readonly txnRef: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly txnType: Prisma.FieldRef<"TransactionLog", 'TxnType'>;
    readonly debitAccount: Prisma.FieldRef<"TransactionLog", 'LedgerAccount'>;
    readonly creditAccount: Prisma.FieldRef<"TransactionLog", 'LedgerAccount'>;
    readonly teacherId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly amount: Prisma.FieldRef<"TransactionLog", 'Decimal'>;
    readonly currency: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly orderId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly paymentId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly refundId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly earningId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly payoutId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly courseId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly studentId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly memo: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly actorUserId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly requestId: Prisma.FieldRef<"TransactionLog", 'String'>;
    readonly occurredAt: Prisma.FieldRef<"TransactionLog", 'DateTime'>;
}
/**
 * TransactionLog findUnique
 */
export type TransactionLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter, which TransactionLog to fetch.
     */
    where: Prisma.TransactionLogWhereUniqueInput;
};
/**
 * TransactionLog findUniqueOrThrow
 */
export type TransactionLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter, which TransactionLog to fetch.
     */
    where: Prisma.TransactionLogWhereUniqueInput;
};
/**
 * TransactionLog findFirst
 */
export type TransactionLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter, which TransactionLog to fetch.
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TransactionLogs to fetch.
     */
    orderBy?: Prisma.TransactionLogOrderByWithRelationInput | Prisma.TransactionLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TransactionLogs.
     */
    cursor?: Prisma.TransactionLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TransactionLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TransactionLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TransactionLogs.
     */
    distinct?: Prisma.TransactionLogScalarFieldEnum | Prisma.TransactionLogScalarFieldEnum[];
};
/**
 * TransactionLog findFirstOrThrow
 */
export type TransactionLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter, which TransactionLog to fetch.
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TransactionLogs to fetch.
     */
    orderBy?: Prisma.TransactionLogOrderByWithRelationInput | Prisma.TransactionLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TransactionLogs.
     */
    cursor?: Prisma.TransactionLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TransactionLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TransactionLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TransactionLogs.
     */
    distinct?: Prisma.TransactionLogScalarFieldEnum | Prisma.TransactionLogScalarFieldEnum[];
};
/**
 * TransactionLog findMany
 */
export type TransactionLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter, which TransactionLogs to fetch.
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TransactionLogs to fetch.
     */
    orderBy?: Prisma.TransactionLogOrderByWithRelationInput | Prisma.TransactionLogOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TransactionLogs.
     */
    cursor?: Prisma.TransactionLogWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TransactionLogs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TransactionLogs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TransactionLogs.
     */
    distinct?: Prisma.TransactionLogScalarFieldEnum | Prisma.TransactionLogScalarFieldEnum[];
};
/**
 * TransactionLog create
 */
export type TransactionLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * The data needed to create a TransactionLog.
     */
    data: Prisma.XOR<Prisma.TransactionLogCreateInput, Prisma.TransactionLogUncheckedCreateInput>;
};
/**
 * TransactionLog createMany
 */
export type TransactionLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransactionLogs.
     */
    data: Prisma.TransactionLogCreateManyInput | Prisma.TransactionLogCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TransactionLog update
 */
export type TransactionLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * The data needed to update a TransactionLog.
     */
    data: Prisma.XOR<Prisma.TransactionLogUpdateInput, Prisma.TransactionLogUncheckedUpdateInput>;
    /**
     * Choose, which TransactionLog to update.
     */
    where: Prisma.TransactionLogWhereUniqueInput;
};
/**
 * TransactionLog updateMany
 */
export type TransactionLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TransactionLogs.
     */
    data: Prisma.XOR<Prisma.TransactionLogUpdateManyMutationInput, Prisma.TransactionLogUncheckedUpdateManyInput>;
    /**
     * Filter which TransactionLogs to update
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * Limit how many TransactionLogs to update.
     */
    limit?: number;
};
/**
 * TransactionLog upsert
 */
export type TransactionLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * The filter to search for the TransactionLog to update in case it exists.
     */
    where: Prisma.TransactionLogWhereUniqueInput;
    /**
     * In case the TransactionLog found by the `where` argument doesn't exist, create a new TransactionLog with this data.
     */
    create: Prisma.XOR<Prisma.TransactionLogCreateInput, Prisma.TransactionLogUncheckedCreateInput>;
    /**
     * In case the TransactionLog was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TransactionLogUpdateInput, Prisma.TransactionLogUncheckedUpdateInput>;
};
/**
 * TransactionLog delete
 */
export type TransactionLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
    /**
     * Filter which TransactionLog to delete.
     */
    where: Prisma.TransactionLogWhereUniqueInput;
};
/**
 * TransactionLog deleteMany
 */
export type TransactionLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionLogs to delete
     */
    where?: Prisma.TransactionLogWhereInput;
    /**
     * Limit how many TransactionLogs to delete.
     */
    limit?: number;
};
/**
 * TransactionLog without action
 */
export type TransactionLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionLog
     */
    select?: Prisma.TransactionLogSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TransactionLog
     */
    omit?: Prisma.TransactionLogOmit<ExtArgs> | null;
};
