import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnInstanceApi = {
  SwbExternalServiceCreateInstance: "SWBExternalService.CreateInstance",
} as const;
export type XAmzTargetAwsSingleSignOnInstanceApi =
  | (typeof XAmzTargetAwsSingleSignOnInstanceApi)[keyof typeof XAmzTargetAwsSingleSignOnInstanceApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnInstanceApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnInstanceApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnInstanceApi>(XAmzTargetAwsSingleSignOnInstanceApi);
