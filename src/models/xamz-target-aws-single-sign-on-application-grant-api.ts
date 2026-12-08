import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnApplicationGrantApi = {
  SwbExternalServicePutApplicationGrant: "SWBExternalService.PutApplicationGrant",
} as const;
export type XAmzTargetAwsSingleSignOnApplicationGrantApi =
  | (typeof XAmzTargetAwsSingleSignOnApplicationGrantApi)[keyof typeof XAmzTargetAwsSingleSignOnApplicationGrantApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnApplicationGrantApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnApplicationGrantApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnApplicationGrantApi>(XAmzTargetAwsSingleSignOnApplicationGrantApi);
