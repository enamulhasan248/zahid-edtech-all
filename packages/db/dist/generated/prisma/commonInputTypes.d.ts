import type * as runtime from "@prisma/client/runtime/client";
import * as $Enums from "./enums.ts";
import type * as Prisma from "./internal/prismaNamespace.ts";
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | Prisma.EnumUserRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.UserRole[];
    notIn?: $Enums.UserRole[];
    not?: Prisma.NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole;
};
export type EnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus;
};
export type EnumLocaleFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel>;
    in?: $Enums.Locale[];
    notIn?: $Enums.Locale[];
    not?: Prisma.NestedEnumLocaleFilter<$PrismaModel> | $Enums.Locale;
};
export type IntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | null;
    notIn?: bigint[] | number[] | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | Prisma.EnumUserRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.UserRole[];
    notIn?: $Enums.UserRole[];
    not?: Prisma.NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserRoleFilter<$PrismaModel>;
};
export type EnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
};
export type EnumLocaleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel>;
    in?: $Enums.Locale[];
    notIn?: $Enums.Locale[];
    not?: Prisma.NestedEnumLocaleWithAggregatesFilter<$PrismaModel> | $Enums.Locale;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocaleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocaleFilter<$PrismaModel>;
};
export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | null;
    notIn?: bigint[] | number[] | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type EnumSessionRevokeReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | Prisma.EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokeReason[] | null;
    notIn?: $Enums.SessionRevokeReason[] | null;
    not?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokeReason | null;
};
export type EnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | Prisma.EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokeReason[] | null;
    notIn?: $Enums.SessionRevokeReason[] | null;
    not?: Prisma.NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokeReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>;
};
export type EnumTokenPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.TokenPurpose | Prisma.EnumTokenPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.TokenPurpose[];
    notIn?: $Enums.TokenPurpose[];
    not?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel> | $Enums.TokenPurpose;
};
export type EnumMessageChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageChannel | Prisma.EnumMessageChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MessageChannel[];
    notIn?: $Enums.MessageChannel[];
    not?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel> | $Enums.MessageChannel;
};
export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableFilter<$PrismaModel> | boolean | null;
};
export type EnumTokenPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TokenPurpose | Prisma.EnumTokenPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.TokenPurpose[];
    notIn?: $Enums.TokenPurpose[];
    not?: Prisma.NestedEnumTokenPurposeWithAggregatesFilter<$PrismaModel> | $Enums.TokenPurpose;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel>;
};
export type EnumMessageChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageChannel | Prisma.EnumMessageChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MessageChannel[];
    notIn?: $Enums.MessageChannel[];
    not?: Prisma.NestedEnumMessageChannelWithAggregatesFilter<$PrismaModel> | $Enums.MessageChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel>;
};
export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
};
export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    in?: bigint[] | number[];
    notIn?: bigint[] | number[];
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntFilter<$PrismaModel> | bigint | number;
};
export type EnumMarketingChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.MarketingChannel | Prisma.EnumMarketingChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MarketingChannel[];
    notIn?: $Enums.MarketingChannel[];
    not?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel> | $Enums.MarketingChannel;
};
export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    in?: bigint[] | number[];
    notIn?: bigint[] | number[];
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntFilter<$PrismaModel>;
};
export type EnumMarketingChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MarketingChannel | Prisma.EnumMarketingChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MarketingChannel[];
    notIn?: $Enums.MarketingChannel[];
    not?: Prisma.NestedEnumMarketingChannelWithAggregatesFilter<$PrismaModel> | $Enums.MarketingChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel>;
};
export type JsonFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>, Required<JsonFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>;
export type JsonFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type JsonWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonFilter<$PrismaModel>;
};
export type JsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type DecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type EnumCourseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseStatus | Prisma.EnumCourseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseStatus[];
    notIn?: $Enums.CourseStatus[];
    not?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel> | $Enums.CourseStatus;
};
export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
};
export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type EnumCourseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseStatus | Prisma.EnumCourseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseStatus[];
    notIn?: $Enums.CourseStatus[];
    not?: Prisma.NestedEnumCourseStatusWithAggregatesFilter<$PrismaModel> | $Enums.CourseStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel>;
};
export type EnumCourseTeacherStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseTeacherStatus | Prisma.EnumCourseTeacherStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseTeacherStatus[];
    notIn?: $Enums.CourseTeacherStatus[];
    not?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel> | $Enums.CourseTeacherStatus;
};
export type EnumCourseTeacherStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseTeacherStatus | Prisma.EnumCourseTeacherStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseTeacherStatus[];
    notIn?: $Enums.CourseTeacherStatus[];
    not?: Prisma.NestedEnumCourseTeacherStatusWithAggregatesFilter<$PrismaModel> | $Enums.CourseTeacherStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel>;
};
export type EnumNodeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | Prisma.EnumNodeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeType[];
    notIn?: $Enums.NodeType[];
    not?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel> | $Enums.NodeType;
};
export type EnumNodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeStatus | Prisma.EnumNodeStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeStatus[];
    notIn?: $Enums.NodeStatus[];
    not?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel> | $Enums.NodeStatus;
};
export type EnumNodeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | Prisma.EnumNodeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeType[];
    notIn?: $Enums.NodeType[];
    not?: Prisma.NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel> | $Enums.NodeType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel>;
};
export type EnumNodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeStatus | Prisma.EnumNodeStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeStatus[];
    notIn?: $Enums.NodeStatus[];
    not?: Prisma.NestedEnumNodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.NodeStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel>;
};
export type EnumRevisionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RevisionStatus | Prisma.EnumRevisionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RevisionStatus[];
    notIn?: $Enums.RevisionStatus[];
    not?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel> | $Enums.RevisionStatus;
};
export type EnumContentKindFilter<$PrismaModel = never> = {
    equals?: $Enums.ContentKind | Prisma.EnumContentKindFieldRefInput<$PrismaModel>;
    in?: $Enums.ContentKind[];
    notIn?: $Enums.ContentKind[];
    not?: Prisma.NestedEnumContentKindFilter<$PrismaModel> | $Enums.ContentKind;
};
export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type EnumRevisionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RevisionStatus | Prisma.EnumRevisionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RevisionStatus[];
    notIn?: $Enums.RevisionStatus[];
    not?: Prisma.NestedEnumRevisionStatusWithAggregatesFilter<$PrismaModel> | $Enums.RevisionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel>;
};
export type EnumContentKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContentKind | Prisma.EnumContentKindFieldRefInput<$PrismaModel>;
    in?: $Enums.ContentKind[];
    notIn?: $Enums.ContentKind[];
    not?: Prisma.NestedEnumContentKindWithAggregatesFilter<$PrismaModel> | $Enums.ContentKind;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContentKindFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContentKindFilter<$PrismaModel>;
};
export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type EnumMediaKindFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaKind | Prisma.EnumMediaKindFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaKind[];
    notIn?: $Enums.MediaKind[];
    not?: Prisma.NestedEnumMediaKindFilter<$PrismaModel> | $Enums.MediaKind;
};
export type EnumMediaProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaProvider | Prisma.EnumMediaProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaProvider[];
    notIn?: $Enums.MediaProvider[];
    not?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel> | $Enums.MediaProvider;
};
export type EnumMediaStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaStatus | Prisma.EnumMediaStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaStatus[];
    notIn?: $Enums.MediaStatus[];
    not?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel> | $Enums.MediaStatus;
};
export type EnumMediaVisibilityFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaVisibility | Prisma.EnumMediaVisibilityFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaVisibility[];
    notIn?: $Enums.MediaVisibility[];
    not?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel> | $Enums.MediaVisibility;
};
export type EnumMediaKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaKind | Prisma.EnumMediaKindFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaKind[];
    notIn?: $Enums.MediaKind[];
    not?: Prisma.NestedEnumMediaKindWithAggregatesFilter<$PrismaModel> | $Enums.MediaKind;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaKindFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaKindFilter<$PrismaModel>;
};
export type EnumMediaProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaProvider | Prisma.EnumMediaProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaProvider[];
    notIn?: $Enums.MediaProvider[];
    not?: Prisma.NestedEnumMediaProviderWithAggregatesFilter<$PrismaModel> | $Enums.MediaProvider;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel>;
};
export type EnumMediaStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaStatus | Prisma.EnumMediaStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaStatus[];
    notIn?: $Enums.MediaStatus[];
    not?: Prisma.NestedEnumMediaStatusWithAggregatesFilter<$PrismaModel> | $Enums.MediaStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel>;
};
export type EnumMediaVisibilityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaVisibility | Prisma.EnumMediaVisibilityFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaVisibility[];
    notIn?: $Enums.MediaVisibility[];
    not?: Prisma.NestedEnumMediaVisibilityWithAggregatesFilter<$PrismaModel> | $Enums.MediaVisibility;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel>;
};
export type EnumQuestionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionType | Prisma.EnumQuestionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.QuestionType[];
    notIn?: $Enums.QuestionType[];
    not?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel> | $Enums.QuestionType;
};
export type EnumQuestionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionType | Prisma.EnumQuestionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.QuestionType[];
    notIn?: $Enums.QuestionType[];
    not?: Prisma.NestedEnumQuestionTypeWithAggregatesFilter<$PrismaModel> | $Enums.QuestionType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel>;
};
export type EnumAttemptStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | Prisma.EnumAttemptStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttemptStatus[];
    notIn?: $Enums.AttemptStatus[];
    not?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel> | $Enums.AttemptStatus;
};
export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type EnumAttemptStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | Prisma.EnumAttemptStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttemptStatus[];
    notIn?: $Enums.AttemptStatus[];
    not?: Prisma.NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttemptStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel>;
};
export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type EnumEnrollmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentStatus | Prisma.EnumEnrollmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentStatus[];
    notIn?: $Enums.EnrollmentStatus[];
    not?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel> | $Enums.EnrollmentStatus;
};
export type EnumEnrollmentSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentSource | Prisma.EnumEnrollmentSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentSource[];
    notIn?: $Enums.EnrollmentSource[];
    not?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel> | $Enums.EnrollmentSource;
};
export type EnumEnrollmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentStatus | Prisma.EnumEnrollmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentStatus[];
    notIn?: $Enums.EnrollmentStatus[];
    not?: Prisma.NestedEnumEnrollmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.EnrollmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel>;
};
export type EnumEnrollmentSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentSource | Prisma.EnumEnrollmentSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentSource[];
    notIn?: $Enums.EnrollmentSource[];
    not?: Prisma.NestedEnumEnrollmentSourceWithAggregatesFilter<$PrismaModel> | $Enums.EnrollmentSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel>;
};
export type EnumProgressStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProgressStatus | Prisma.EnumProgressStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProgressStatus[];
    notIn?: $Enums.ProgressStatus[];
    not?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel> | $Enums.ProgressStatus;
};
export type EnumProgressStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProgressStatus | Prisma.EnumProgressStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProgressStatus[];
    notIn?: $Enums.ProgressStatus[];
    not?: Prisma.NestedEnumProgressStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProgressStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel>;
};
export type EnumDiscountTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountType | Prisma.EnumDiscountTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiscountType[];
    notIn?: $Enums.DiscountType[];
    not?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel> | $Enums.DiscountType;
};
export type EnumDiscountTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountType | Prisma.EnumDiscountTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiscountType[];
    notIn?: $Enums.DiscountType[];
    not?: Prisma.NestedEnumDiscountTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiscountType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel>;
};
export type EnumRedemptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RedemptionStatus | Prisma.EnumRedemptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RedemptionStatus[];
    notIn?: $Enums.RedemptionStatus[];
    not?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel> | $Enums.RedemptionStatus;
};
export type EnumRedemptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RedemptionStatus | Prisma.EnumRedemptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RedemptionStatus[];
    notIn?: $Enums.RedemptionStatus[];
    not?: Prisma.NestedEnumRedemptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.RedemptionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel>;
};
export type EnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | Prisma.EnumOrderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OrderStatus[];
    notIn?: $Enums.OrderStatus[];
    not?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus;
};
export type EnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | Prisma.EnumOrderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OrderStatus[];
    notIn?: $Enums.OrderStatus[];
    not?: Prisma.NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel>;
};
export type EnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus;
};
export type EnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
};
export type EnumRefundMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundMethod | Prisma.EnumRefundMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundMethod[];
    notIn?: $Enums.RefundMethod[];
    not?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel> | $Enums.RefundMethod;
};
export type EnumRefundStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | Prisma.EnumRefundStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundStatus[];
    notIn?: $Enums.RefundStatus[];
    not?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel> | $Enums.RefundStatus;
};
export type EnumRefundMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundMethod | Prisma.EnumRefundMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundMethod[];
    notIn?: $Enums.RefundMethod[];
    not?: Prisma.NestedEnumRefundMethodWithAggregatesFilter<$PrismaModel> | $Enums.RefundMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel>;
};
export type EnumRefundStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | Prisma.EnumRefundStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundStatus[];
    notIn?: $Enums.RefundStatus[];
    not?: Prisma.NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel> | $Enums.RefundStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel>;
};
export type EnumEarningTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EarningType | Prisma.EnumEarningTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EarningType[];
    notIn?: $Enums.EarningType[];
    not?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel> | $Enums.EarningType;
};
export type EnumEarningTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EarningType | Prisma.EnumEarningTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EarningType[];
    notIn?: $Enums.EarningType[];
    not?: Prisma.NestedEnumEarningTypeWithAggregatesFilter<$PrismaModel> | $Enums.EarningType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel>;
};
export type EnumPayoutStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutStatus | Prisma.EnumPayoutStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutStatus[];
    notIn?: $Enums.PayoutStatus[];
    not?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel> | $Enums.PayoutStatus;
};
export type EnumPayoutMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutMethod | Prisma.EnumPayoutMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutMethod[];
    notIn?: $Enums.PayoutMethod[];
    not?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel> | $Enums.PayoutMethod;
};
export type EnumPayoutStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutStatus | Prisma.EnumPayoutStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutStatus[];
    notIn?: $Enums.PayoutStatus[];
    not?: Prisma.NestedEnumPayoutStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayoutStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel>;
};
export type EnumPayoutMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutMethod | Prisma.EnumPayoutMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutMethod[];
    notIn?: $Enums.PayoutMethod[];
    not?: Prisma.NestedEnumPayoutMethodWithAggregatesFilter<$PrismaModel> | $Enums.PayoutMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel>;
};
export type EnumTxnTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TxnType | Prisma.EnumTxnTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.TxnType[];
    notIn?: $Enums.TxnType[];
    not?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel> | $Enums.TxnType;
};
export type EnumLedgerAccountFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerAccount | Prisma.EnumLedgerAccountFieldRefInput<$PrismaModel>;
    in?: $Enums.LedgerAccount[];
    notIn?: $Enums.LedgerAccount[];
    not?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel> | $Enums.LedgerAccount;
};
export type EnumTxnTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TxnType | Prisma.EnumTxnTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.TxnType[];
    notIn?: $Enums.TxnType[];
    not?: Prisma.NestedEnumTxnTypeWithAggregatesFilter<$PrismaModel> | $Enums.TxnType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel>;
};
export type EnumLedgerAccountWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerAccount | Prisma.EnumLedgerAccountFieldRefInput<$PrismaModel>;
    in?: $Enums.LedgerAccount[];
    notIn?: $Enums.LedgerAccount[];
    not?: Prisma.NestedEnumLedgerAccountWithAggregatesFilter<$PrismaModel> | $Enums.LedgerAccount;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel>;
};
export type EnumLocaleNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Locale[] | null;
    notIn?: $Enums.Locale[] | null;
    not?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel> | $Enums.Locale | null;
};
export type EnumLocaleNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Locale[] | null;
    notIn?: $Enums.Locale[] | null;
    not?: Prisma.NestedEnumLocaleNullableWithAggregatesFilter<$PrismaModel> | $Enums.Locale | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel>;
};
export type EnumNotificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationStatus | Prisma.EnumNotificationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationStatus[];
    notIn?: $Enums.NotificationStatus[];
    not?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel> | $Enums.NotificationStatus;
};
export type EnumNotificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationStatus | Prisma.EnumNotificationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationStatus[];
    notIn?: $Enums.NotificationStatus[];
    not?: Prisma.NestedEnumNotificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.NotificationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel>;
};
export type EnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | Prisma.EnumOutboxStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OutboxStatus[];
    notIn?: $Enums.OutboxStatus[];
    not?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus;
};
export type EnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | Prisma.EnumOutboxStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OutboxStatus[];
    notIn?: $Enums.OutboxStatus[];
    not?: Prisma.NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel>;
};
export type EnumAuditOperationFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditOperation | Prisma.EnumAuditOperationFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditOperation[];
    notIn?: $Enums.AuditOperation[];
    not?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel> | $Enums.AuditOperation;
};
export type EnumActorTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ActorType | Prisma.EnumActorTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ActorType[];
    notIn?: $Enums.ActorType[];
    not?: Prisma.NestedEnumActorTypeFilter<$PrismaModel> | $Enums.ActorType;
};
export type EnumAuditOperationWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditOperation | Prisma.EnumAuditOperationFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditOperation[];
    notIn?: $Enums.AuditOperation[];
    not?: Prisma.NestedEnumAuditOperationWithAggregatesFilter<$PrismaModel> | $Enums.AuditOperation;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel>;
};
export type EnumActorTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ActorType | Prisma.EnumActorTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ActorType[];
    notIn?: $Enums.ActorType[];
    not?: Prisma.NestedEnumActorTypeWithAggregatesFilter<$PrismaModel> | $Enums.ActorType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumActorTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumActorTypeFilter<$PrismaModel>;
};
export type EnumAuthEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthEventType | Prisma.EnumAuthEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AuthEventType[];
    notIn?: $Enums.AuthEventType[];
    not?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel> | $Enums.AuthEventType;
};
export type EnumAuthEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthEventType | Prisma.EnumAuthEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AuthEventType[];
    notIn?: $Enums.AuthEventType[];
    not?: Prisma.NestedEnumAuthEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.AuthEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel>;
};
export type EnumGatewayEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayEventType | Prisma.EnumGatewayEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayEventType[];
    notIn?: $Enums.GatewayEventType[];
    not?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel> | $Enums.GatewayEventType;
};
export type EnumGatewayProcessOutcomeFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayProcessOutcome | Prisma.EnumGatewayProcessOutcomeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayProcessOutcome[];
    notIn?: $Enums.GatewayProcessOutcome[];
    not?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel> | $Enums.GatewayProcessOutcome;
};
export type EnumGatewayEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayEventType | Prisma.EnumGatewayEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayEventType[];
    notIn?: $Enums.GatewayEventType[];
    not?: Prisma.NestedEnumGatewayEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.GatewayEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel>;
};
export type EnumGatewayProcessOutcomeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayProcessOutcome | Prisma.EnumGatewayProcessOutcomeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayProcessOutcome[];
    notIn?: $Enums.GatewayProcessOutcome[];
    not?: Prisma.NestedEnumGatewayProcessOutcomeWithAggregatesFilter<$PrismaModel> | $Enums.GatewayProcessOutcome;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel>;
};
export type EnumReviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | Prisma.EnumReviewStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ReviewStatus[];
    notIn?: $Enums.ReviewStatus[];
    not?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel> | $Enums.ReviewStatus;
};
export type EnumReviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | Prisma.EnumReviewStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ReviewStatus[];
    notIn?: $Enums.ReviewStatus[];
    not?: Prisma.NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReviewStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel>;
};
export type EnumRestoreRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RestoreRequestStatus | Prisma.EnumRestoreRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RestoreRequestStatus[];
    notIn?: $Enums.RestoreRequestStatus[];
    not?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel> | $Enums.RestoreRequestStatus;
};
export type EnumRestoreRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RestoreRequestStatus | Prisma.EnumRestoreRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RestoreRequestStatus[];
    notIn?: $Enums.RestoreRequestStatus[];
    not?: Prisma.NestedEnumRestoreRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.RestoreRequestStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel>;
};
export type EnumContactStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContactStatus | Prisma.EnumContactStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ContactStatus[];
    notIn?: $Enums.ContactStatus[];
    not?: Prisma.NestedEnumContactStatusFilter<$PrismaModel> | $Enums.ContactStatus;
};
export type EnumContactStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContactStatus | Prisma.EnumContactStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ContactStatus[];
    notIn?: $Enums.ContactStatus[];
    not?: Prisma.NestedEnumContactStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContactStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContactStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContactStatusFilter<$PrismaModel>;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | Prisma.EnumUserRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.UserRole[];
    notIn?: $Enums.UserRole[];
    not?: Prisma.NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole;
};
export type NestedEnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus;
};
export type NestedEnumLocaleFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel>;
    in?: $Enums.Locale[];
    notIn?: $Enums.Locale[];
    not?: Prisma.NestedEnumLocaleFilter<$PrismaModel> | $Enums.Locale;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | null;
    notIn?: bigint[] | number[] | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[];
    notIn?: string[];
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | null;
    notIn?: Date[] | string[] | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | null;
    notIn?: string[] | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    search?: string;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | Prisma.EnumUserRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.UserRole[];
    notIn?: $Enums.UserRole[];
    not?: Prisma.NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserRoleFilter<$PrismaModel>;
};
export type NestedEnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | Prisma.EnumUserStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserStatus[];
    notIn?: $Enums.UserStatus[];
    not?: Prisma.NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserStatusFilter<$PrismaModel>;
};
export type NestedEnumLocaleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel>;
    in?: $Enums.Locale[];
    notIn?: $Enums.Locale[];
    not?: Prisma.NestedEnumLocaleWithAggregatesFilter<$PrismaModel> | $Enums.Locale;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocaleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocaleFilter<$PrismaModel>;
};
export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    in?: number[];
    notIn?: number[];
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatFilter<$PrismaModel> | number;
};
export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | null;
    notIn?: bigint[] | number[] | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
};
export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[];
    notIn?: Date[] | string[];
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | Prisma.EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokeReason[] | null;
    notIn?: $Enums.SessionRevokeReason[] | null;
    not?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokeReason | null;
};
export type NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | Prisma.EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SessionRevokeReason[] | null;
    notIn?: $Enums.SessionRevokeReason[] | null;
    not?: Prisma.NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokeReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>;
};
export type NestedEnumTokenPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.TokenPurpose | Prisma.EnumTokenPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.TokenPurpose[];
    notIn?: $Enums.TokenPurpose[];
    not?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel> | $Enums.TokenPurpose;
};
export type NestedEnumMessageChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageChannel | Prisma.EnumMessageChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MessageChannel[];
    notIn?: $Enums.MessageChannel[];
    not?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel> | $Enums.MessageChannel;
};
export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableFilter<$PrismaModel> | boolean | null;
};
export type NestedEnumTokenPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TokenPurpose | Prisma.EnumTokenPurposeFieldRefInput<$PrismaModel>;
    in?: $Enums.TokenPurpose[];
    notIn?: $Enums.TokenPurpose[];
    not?: Prisma.NestedEnumTokenPurposeWithAggregatesFilter<$PrismaModel> | $Enums.TokenPurpose;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTokenPurposeFilter<$PrismaModel>;
};
export type NestedEnumMessageChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageChannel | Prisma.EnumMessageChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MessageChannel[];
    notIn?: $Enums.MessageChannel[];
    not?: Prisma.NestedEnumMessageChannelWithAggregatesFilter<$PrismaModel> | $Enums.MessageChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMessageChannelFilter<$PrismaModel>;
};
export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
};
export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    in?: bigint[] | number[];
    notIn?: bigint[] | number[];
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntFilter<$PrismaModel> | bigint | number;
};
export type NestedEnumMarketingChannelFilter<$PrismaModel = never> = {
    equals?: $Enums.MarketingChannel | Prisma.EnumMarketingChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MarketingChannel[];
    notIn?: $Enums.MarketingChannel[];
    not?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel> | $Enums.MarketingChannel;
};
export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    in?: bigint[] | number[];
    notIn?: bigint[] | number[];
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntFilter<$PrismaModel>;
};
export type NestedEnumMarketingChannelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MarketingChannel | Prisma.EnumMarketingChannelFieldRefInput<$PrismaModel>;
    in?: $Enums.MarketingChannel[];
    notIn?: $Enums.MarketingChannel[];
    not?: Prisma.NestedEnumMarketingChannelWithAggregatesFilter<$PrismaModel> | $Enums.MarketingChannel;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMarketingChannelFilter<$PrismaModel>;
};
export type NestedJsonFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NestedEnumCourseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseStatus | Prisma.EnumCourseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseStatus[];
    notIn?: $Enums.CourseStatus[];
    not?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel> | $Enums.CourseStatus;
};
export type NestedJsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string;
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue;
    lte?: runtime.InputJsonValue;
    gt?: runtime.InputJsonValue;
    gte?: runtime.InputJsonValue;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[];
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type NestedEnumCourseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseStatus | Prisma.EnumCourseStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseStatus[];
    notIn?: $Enums.CourseStatus[];
    not?: Prisma.NestedEnumCourseStatusWithAggregatesFilter<$PrismaModel> | $Enums.CourseStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCourseStatusFilter<$PrismaModel>;
};
export type NestedEnumCourseTeacherStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseTeacherStatus | Prisma.EnumCourseTeacherStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseTeacherStatus[];
    notIn?: $Enums.CourseTeacherStatus[];
    not?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel> | $Enums.CourseTeacherStatus;
};
export type NestedEnumCourseTeacherStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CourseTeacherStatus | Prisma.EnumCourseTeacherStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.CourseTeacherStatus[];
    notIn?: $Enums.CourseTeacherStatus[];
    not?: Prisma.NestedEnumCourseTeacherStatusWithAggregatesFilter<$PrismaModel> | $Enums.CourseTeacherStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumCourseTeacherStatusFilter<$PrismaModel>;
};
export type NestedEnumNodeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | Prisma.EnumNodeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeType[];
    notIn?: $Enums.NodeType[];
    not?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel> | $Enums.NodeType;
};
export type NestedEnumNodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeStatus | Prisma.EnumNodeStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeStatus[];
    notIn?: $Enums.NodeStatus[];
    not?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel> | $Enums.NodeStatus;
};
export type NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | Prisma.EnumNodeTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeType[];
    notIn?: $Enums.NodeType[];
    not?: Prisma.NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel> | $Enums.NodeType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNodeTypeFilter<$PrismaModel>;
};
export type NestedEnumNodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeStatus | Prisma.EnumNodeStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NodeStatus[];
    notIn?: $Enums.NodeStatus[];
    not?: Prisma.NestedEnumNodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.NodeStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNodeStatusFilter<$PrismaModel>;
};
export type NestedEnumRevisionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RevisionStatus | Prisma.EnumRevisionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RevisionStatus[];
    notIn?: $Enums.RevisionStatus[];
    not?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel> | $Enums.RevisionStatus;
};
export type NestedEnumContentKindFilter<$PrismaModel = never> = {
    equals?: $Enums.ContentKind | Prisma.EnumContentKindFieldRefInput<$PrismaModel>;
    in?: $Enums.ContentKind[];
    notIn?: $Enums.ContentKind[];
    not?: Prisma.NestedEnumContentKindFilter<$PrismaModel> | $Enums.ContentKind;
};
export type NestedEnumRevisionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RevisionStatus | Prisma.EnumRevisionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RevisionStatus[];
    notIn?: $Enums.RevisionStatus[];
    not?: Prisma.NestedEnumRevisionStatusWithAggregatesFilter<$PrismaModel> | $Enums.RevisionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRevisionStatusFilter<$PrismaModel>;
};
export type NestedEnumContentKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContentKind | Prisma.EnumContentKindFieldRefInput<$PrismaModel>;
    in?: $Enums.ContentKind[];
    notIn?: $Enums.ContentKind[];
    not?: Prisma.NestedEnumContentKindWithAggregatesFilter<$PrismaModel> | $Enums.ContentKind;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContentKindFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContentKindFilter<$PrismaModel>;
};
export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | null;
    notIn?: number[] | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type NestedEnumMediaKindFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaKind | Prisma.EnumMediaKindFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaKind[];
    notIn?: $Enums.MediaKind[];
    not?: Prisma.NestedEnumMediaKindFilter<$PrismaModel> | $Enums.MediaKind;
};
export type NestedEnumMediaProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaProvider | Prisma.EnumMediaProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaProvider[];
    notIn?: $Enums.MediaProvider[];
    not?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel> | $Enums.MediaProvider;
};
export type NestedEnumMediaStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaStatus | Prisma.EnumMediaStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaStatus[];
    notIn?: $Enums.MediaStatus[];
    not?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel> | $Enums.MediaStatus;
};
export type NestedEnumMediaVisibilityFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaVisibility | Prisma.EnumMediaVisibilityFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaVisibility[];
    notIn?: $Enums.MediaVisibility[];
    not?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel> | $Enums.MediaVisibility;
};
export type NestedEnumMediaKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaKind | Prisma.EnumMediaKindFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaKind[];
    notIn?: $Enums.MediaKind[];
    not?: Prisma.NestedEnumMediaKindWithAggregatesFilter<$PrismaModel> | $Enums.MediaKind;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaKindFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaKindFilter<$PrismaModel>;
};
export type NestedEnumMediaProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaProvider | Prisma.EnumMediaProviderFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaProvider[];
    notIn?: $Enums.MediaProvider[];
    not?: Prisma.NestedEnumMediaProviderWithAggregatesFilter<$PrismaModel> | $Enums.MediaProvider;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaProviderFilter<$PrismaModel>;
};
export type NestedEnumMediaStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaStatus | Prisma.EnumMediaStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaStatus[];
    notIn?: $Enums.MediaStatus[];
    not?: Prisma.NestedEnumMediaStatusWithAggregatesFilter<$PrismaModel> | $Enums.MediaStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaStatusFilter<$PrismaModel>;
};
export type NestedEnumMediaVisibilityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MediaVisibility | Prisma.EnumMediaVisibilityFieldRefInput<$PrismaModel>;
    in?: $Enums.MediaVisibility[];
    notIn?: $Enums.MediaVisibility[];
    not?: Prisma.NestedEnumMediaVisibilityWithAggregatesFilter<$PrismaModel> | $Enums.MediaVisibility;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMediaVisibilityFilter<$PrismaModel>;
};
export type NestedEnumQuestionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionType | Prisma.EnumQuestionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.QuestionType[];
    notIn?: $Enums.QuestionType[];
    not?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel> | $Enums.QuestionType;
};
export type NestedEnumQuestionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionType | Prisma.EnumQuestionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.QuestionType[];
    notIn?: $Enums.QuestionType[];
    not?: Prisma.NestedEnumQuestionTypeWithAggregatesFilter<$PrismaModel> | $Enums.QuestionType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumQuestionTypeFilter<$PrismaModel>;
};
export type NestedEnumAttemptStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | Prisma.EnumAttemptStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttemptStatus[];
    notIn?: $Enums.AttemptStatus[];
    not?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel> | $Enums.AttemptStatus;
};
export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttemptStatus | Prisma.EnumAttemptStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttemptStatus[];
    notIn?: $Enums.AttemptStatus[];
    not?: Prisma.NestedEnumAttemptStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttemptStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttemptStatusFilter<$PrismaModel>;
};
export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type NestedEnumEnrollmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentStatus | Prisma.EnumEnrollmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentStatus[];
    notIn?: $Enums.EnrollmentStatus[];
    not?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel> | $Enums.EnrollmentStatus;
};
export type NestedEnumEnrollmentSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentSource | Prisma.EnumEnrollmentSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentSource[];
    notIn?: $Enums.EnrollmentSource[];
    not?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel> | $Enums.EnrollmentSource;
};
export type NestedEnumEnrollmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentStatus | Prisma.EnumEnrollmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentStatus[];
    notIn?: $Enums.EnrollmentStatus[];
    not?: Prisma.NestedEnumEnrollmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.EnrollmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEnrollmentStatusFilter<$PrismaModel>;
};
export type NestedEnumEnrollmentSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EnrollmentSource | Prisma.EnumEnrollmentSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.EnrollmentSource[];
    notIn?: $Enums.EnrollmentSource[];
    not?: Prisma.NestedEnumEnrollmentSourceWithAggregatesFilter<$PrismaModel> | $Enums.EnrollmentSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEnrollmentSourceFilter<$PrismaModel>;
};
export type NestedEnumProgressStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProgressStatus | Prisma.EnumProgressStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProgressStatus[];
    notIn?: $Enums.ProgressStatus[];
    not?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel> | $Enums.ProgressStatus;
};
export type NestedEnumProgressStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProgressStatus | Prisma.EnumProgressStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProgressStatus[];
    notIn?: $Enums.ProgressStatus[];
    not?: Prisma.NestedEnumProgressStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProgressStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProgressStatusFilter<$PrismaModel>;
};
export type NestedEnumDiscountTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountType | Prisma.EnumDiscountTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiscountType[];
    notIn?: $Enums.DiscountType[];
    not?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel> | $Enums.DiscountType;
};
export type NestedEnumDiscountTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscountType | Prisma.EnumDiscountTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.DiscountType[];
    notIn?: $Enums.DiscountType[];
    not?: Prisma.NestedEnumDiscountTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiscountType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDiscountTypeFilter<$PrismaModel>;
};
export type NestedEnumRedemptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RedemptionStatus | Prisma.EnumRedemptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RedemptionStatus[];
    notIn?: $Enums.RedemptionStatus[];
    not?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel> | $Enums.RedemptionStatus;
};
export type NestedEnumRedemptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RedemptionStatus | Prisma.EnumRedemptionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RedemptionStatus[];
    notIn?: $Enums.RedemptionStatus[];
    not?: Prisma.NestedEnumRedemptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.RedemptionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRedemptionStatusFilter<$PrismaModel>;
};
export type NestedEnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | Prisma.EnumOrderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OrderStatus[];
    notIn?: $Enums.OrderStatus[];
    not?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus;
};
export type NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | Prisma.EnumOrderStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OrderStatus[];
    notIn?: $Enums.OrderStatus[];
    not?: Prisma.NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOrderStatusFilter<$PrismaModel>;
};
export type NestedEnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus;
};
export type NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | Prisma.EnumPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PaymentStatus[];
    notIn?: $Enums.PaymentStatus[];
    not?: Prisma.NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPaymentStatusFilter<$PrismaModel>;
};
export type NestedEnumRefundMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundMethod | Prisma.EnumRefundMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundMethod[];
    notIn?: $Enums.RefundMethod[];
    not?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel> | $Enums.RefundMethod;
};
export type NestedEnumRefundStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | Prisma.EnumRefundStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundStatus[];
    notIn?: $Enums.RefundStatus[];
    not?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel> | $Enums.RefundStatus;
};
export type NestedEnumRefundMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundMethod | Prisma.EnumRefundMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundMethod[];
    notIn?: $Enums.RefundMethod[];
    not?: Prisma.NestedEnumRefundMethodWithAggregatesFilter<$PrismaModel> | $Enums.RefundMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRefundMethodFilter<$PrismaModel>;
};
export type NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RefundStatus | Prisma.EnumRefundStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RefundStatus[];
    notIn?: $Enums.RefundStatus[];
    not?: Prisma.NestedEnumRefundStatusWithAggregatesFilter<$PrismaModel> | $Enums.RefundStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRefundStatusFilter<$PrismaModel>;
};
export type NestedEnumEarningTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EarningType | Prisma.EnumEarningTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EarningType[];
    notIn?: $Enums.EarningType[];
    not?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel> | $Enums.EarningType;
};
export type NestedEnumEarningTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EarningType | Prisma.EnumEarningTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.EarningType[];
    notIn?: $Enums.EarningType[];
    not?: Prisma.NestedEnumEarningTypeWithAggregatesFilter<$PrismaModel> | $Enums.EarningType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEarningTypeFilter<$PrismaModel>;
};
export type NestedEnumPayoutStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutStatus | Prisma.EnumPayoutStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutStatus[];
    notIn?: $Enums.PayoutStatus[];
    not?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel> | $Enums.PayoutStatus;
};
export type NestedEnumPayoutMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutMethod | Prisma.EnumPayoutMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutMethod[];
    notIn?: $Enums.PayoutMethod[];
    not?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel> | $Enums.PayoutMethod;
};
export type NestedEnumPayoutStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutStatus | Prisma.EnumPayoutStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutStatus[];
    notIn?: $Enums.PayoutStatus[];
    not?: Prisma.NestedEnumPayoutStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayoutStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayoutStatusFilter<$PrismaModel>;
};
export type NestedEnumPayoutMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayoutMethod | Prisma.EnumPayoutMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayoutMethod[];
    notIn?: $Enums.PayoutMethod[];
    not?: Prisma.NestedEnumPayoutMethodWithAggregatesFilter<$PrismaModel> | $Enums.PayoutMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayoutMethodFilter<$PrismaModel>;
};
export type NestedEnumTxnTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TxnType | Prisma.EnumTxnTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.TxnType[];
    notIn?: $Enums.TxnType[];
    not?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel> | $Enums.TxnType;
};
export type NestedEnumLedgerAccountFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerAccount | Prisma.EnumLedgerAccountFieldRefInput<$PrismaModel>;
    in?: $Enums.LedgerAccount[];
    notIn?: $Enums.LedgerAccount[];
    not?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel> | $Enums.LedgerAccount;
};
export type NestedEnumTxnTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TxnType | Prisma.EnumTxnTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.TxnType[];
    notIn?: $Enums.TxnType[];
    not?: Prisma.NestedEnumTxnTypeWithAggregatesFilter<$PrismaModel> | $Enums.TxnType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTxnTypeFilter<$PrismaModel>;
};
export type NestedEnumLedgerAccountWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerAccount | Prisma.EnumLedgerAccountFieldRefInput<$PrismaModel>;
    in?: $Enums.LedgerAccount[];
    notIn?: $Enums.LedgerAccount[];
    not?: Prisma.NestedEnumLedgerAccountWithAggregatesFilter<$PrismaModel> | $Enums.LedgerAccount;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLedgerAccountFilter<$PrismaModel>;
};
export type NestedEnumLocaleNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Locale[] | null;
    notIn?: $Enums.Locale[] | null;
    not?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel> | $Enums.Locale | null;
};
export type NestedEnumLocaleNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Locale | Prisma.EnumLocaleFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Locale[] | null;
    notIn?: $Enums.Locale[] | null;
    not?: Prisma.NestedEnumLocaleNullableWithAggregatesFilter<$PrismaModel> | $Enums.Locale | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLocaleNullableFilter<$PrismaModel>;
};
export type NestedEnumNotificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationStatus | Prisma.EnumNotificationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationStatus[];
    notIn?: $Enums.NotificationStatus[];
    not?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel> | $Enums.NotificationStatus;
};
export type NestedEnumNotificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NotificationStatus | Prisma.EnumNotificationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.NotificationStatus[];
    notIn?: $Enums.NotificationStatus[];
    not?: Prisma.NestedEnumNotificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.NotificationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumNotificationStatusFilter<$PrismaModel>;
};
export type NestedEnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | Prisma.EnumOutboxStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OutboxStatus[];
    notIn?: $Enums.OutboxStatus[];
    not?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus;
};
export type NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | Prisma.EnumOutboxStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.OutboxStatus[];
    notIn?: $Enums.OutboxStatus[];
    not?: Prisma.NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumOutboxStatusFilter<$PrismaModel>;
};
export type NestedEnumAuditOperationFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditOperation | Prisma.EnumAuditOperationFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditOperation[];
    notIn?: $Enums.AuditOperation[];
    not?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel> | $Enums.AuditOperation;
};
export type NestedEnumActorTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ActorType | Prisma.EnumActorTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ActorType[];
    notIn?: $Enums.ActorType[];
    not?: Prisma.NestedEnumActorTypeFilter<$PrismaModel> | $Enums.ActorType;
};
export type NestedEnumAuditOperationWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuditOperation | Prisma.EnumAuditOperationFieldRefInput<$PrismaModel>;
    in?: $Enums.AuditOperation[];
    notIn?: $Enums.AuditOperation[];
    not?: Prisma.NestedEnumAuditOperationWithAggregatesFilter<$PrismaModel> | $Enums.AuditOperation;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuditOperationFilter<$PrismaModel>;
};
export type NestedEnumActorTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ActorType | Prisma.EnumActorTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ActorType[];
    notIn?: $Enums.ActorType[];
    not?: Prisma.NestedEnumActorTypeWithAggregatesFilter<$PrismaModel> | $Enums.ActorType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumActorTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumActorTypeFilter<$PrismaModel>;
};
export type NestedEnumAuthEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthEventType | Prisma.EnumAuthEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AuthEventType[];
    notIn?: $Enums.AuthEventType[];
    not?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel> | $Enums.AuthEventType;
};
export type NestedEnumAuthEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthEventType | Prisma.EnumAuthEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AuthEventType[];
    notIn?: $Enums.AuthEventType[];
    not?: Prisma.NestedEnumAuthEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.AuthEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAuthEventTypeFilter<$PrismaModel>;
};
export type NestedEnumGatewayEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayEventType | Prisma.EnumGatewayEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayEventType[];
    notIn?: $Enums.GatewayEventType[];
    not?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel> | $Enums.GatewayEventType;
};
export type NestedEnumGatewayProcessOutcomeFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayProcessOutcome | Prisma.EnumGatewayProcessOutcomeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayProcessOutcome[];
    notIn?: $Enums.GatewayProcessOutcome[];
    not?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel> | $Enums.GatewayProcessOutcome;
};
export type NestedEnumGatewayEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayEventType | Prisma.EnumGatewayEventTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayEventType[];
    notIn?: $Enums.GatewayEventType[];
    not?: Prisma.NestedEnumGatewayEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.GatewayEventType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGatewayEventTypeFilter<$PrismaModel>;
};
export type NestedEnumGatewayProcessOutcomeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayProcessOutcome | Prisma.EnumGatewayProcessOutcomeFieldRefInput<$PrismaModel>;
    in?: $Enums.GatewayProcessOutcome[];
    notIn?: $Enums.GatewayProcessOutcome[];
    not?: Prisma.NestedEnumGatewayProcessOutcomeWithAggregatesFilter<$PrismaModel> | $Enums.GatewayProcessOutcome;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGatewayProcessOutcomeFilter<$PrismaModel>;
};
export type NestedEnumReviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | Prisma.EnumReviewStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ReviewStatus[];
    notIn?: $Enums.ReviewStatus[];
    not?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel> | $Enums.ReviewStatus;
};
export type NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReviewStatus | Prisma.EnumReviewStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ReviewStatus[];
    notIn?: $Enums.ReviewStatus[];
    not?: Prisma.NestedEnumReviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReviewStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumReviewStatusFilter<$PrismaModel>;
};
export type NestedEnumRestoreRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RestoreRequestStatus | Prisma.EnumRestoreRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RestoreRequestStatus[];
    notIn?: $Enums.RestoreRequestStatus[];
    not?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel> | $Enums.RestoreRequestStatus;
};
export type NestedEnumRestoreRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RestoreRequestStatus | Prisma.EnumRestoreRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.RestoreRequestStatus[];
    notIn?: $Enums.RestoreRequestStatus[];
    not?: Prisma.NestedEnumRestoreRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.RestoreRequestStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumRestoreRequestStatusFilter<$PrismaModel>;
};
export type NestedEnumContactStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ContactStatus | Prisma.EnumContactStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ContactStatus[];
    notIn?: $Enums.ContactStatus[];
    not?: Prisma.NestedEnumContactStatusFilter<$PrismaModel> | $Enums.ContactStatus;
};
export type NestedEnumContactStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContactStatus | Prisma.EnumContactStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ContactStatus[];
    notIn?: $Enums.ContactStatus[];
    not?: Prisma.NestedEnumContactStatusWithAggregatesFilter<$PrismaModel> | $Enums.ContactStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContactStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContactStatusFilter<$PrismaModel>;
};
