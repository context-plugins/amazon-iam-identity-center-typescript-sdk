import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationAuthenticationMethods = {
  SwbExternalServiceListApplicationAuthenticationMethods:
    "SWBExternalService.ListApplicationAuthenticationMethods",
} as const;
export type XAmzTargetListApplicationAuthenticationMethods =
  | (typeof XAmzTargetListApplicationAuthenticationMethods)[keyof typeof XAmzTargetListApplicationAuthenticationMethods]
  | (string & {});

export const xAmzTargetListApplicationAuthenticationMethodsSchema: EnumSchema<XAmzTargetListApplicationAuthenticationMethods> =
  s.enumOf<XAmzTargetListApplicationAuthenticationMethods>(XAmzTargetListApplicationAuthenticationMethods);
