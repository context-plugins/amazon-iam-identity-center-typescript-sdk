import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTrustedTokenIssuers = {
  SwbExternalServiceListTrustedTokenIssuers: "SWBExternalService.ListTrustedTokenIssuers",
} as const;
export type XAmzTargetListTrustedTokenIssuers =
  | (typeof XAmzTargetListTrustedTokenIssuers)[keyof typeof XAmzTargetListTrustedTokenIssuers]
  | (string & {});

export const xAmzTargetListTrustedTokenIssuersSchema: EnumSchema<XAmzTargetListTrustedTokenIssuers> =
  s.enumOf<XAmzTargetListTrustedTokenIssuers>(XAmzTargetListTrustedTokenIssuers);
