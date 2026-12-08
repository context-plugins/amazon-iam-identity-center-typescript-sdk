import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnApplicationApi = {
  SwbExternalServiceCreateApplication: "SWBExternalService.CreateApplication",
} as const;
export type XAmzTargetAwsSingleSignOnApplicationApi =
  | (typeof XAmzTargetAwsSingleSignOnApplicationApi)[keyof typeof XAmzTargetAwsSingleSignOnApplicationApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnApplicationApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnApplicationApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnApplicationApi>(XAmzTargetAwsSingleSignOnApplicationApi);
