import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApplicationAuthenticationMethod = {
  SwbExternalServiceGetApplicationAuthenticationMethod:
    "SWBExternalService.GetApplicationAuthenticationMethod",
} as const;
export type XAmzTargetGetApplicationAuthenticationMethod =
  | (typeof XAmzTargetGetApplicationAuthenticationMethod)[keyof typeof XAmzTargetGetApplicationAuthenticationMethod]
  | (string & {});

export const xAmzTargetGetApplicationAuthenticationMethodSchema: EnumSchema<XAmzTargetGetApplicationAuthenticationMethod> =
  s.enumOf<XAmzTargetGetApplicationAuthenticationMethod>(XAmzTargetGetApplicationAuthenticationMethod);
