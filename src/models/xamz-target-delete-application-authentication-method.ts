import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApplicationAuthenticationMethod = {
  SwbExternalServiceDeleteApplicationAuthenticationMethod:
    "SWBExternalService.DeleteApplicationAuthenticationMethod",
} as const;
export type XAmzTargetDeleteApplicationAuthenticationMethod =
  | (typeof XAmzTargetDeleteApplicationAuthenticationMethod)[keyof typeof XAmzTargetDeleteApplicationAuthenticationMethod]
  | (string & {});

export const xAmzTargetDeleteApplicationAuthenticationMethodSchema: EnumSchema<XAmzTargetDeleteApplicationAuthenticationMethod> =
  s.enumOf<XAmzTargetDeleteApplicationAuthenticationMethod>(XAmzTargetDeleteApplicationAuthenticationMethod);
