import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi = {
  SwbExternalServicePutApplicationAuthenticationMethod:
    "SWBExternalService.PutApplicationAuthenticationMethod",
} as const;
export type XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi =
  | (typeof XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi)[keyof typeof XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi>(
    XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi,
  );
