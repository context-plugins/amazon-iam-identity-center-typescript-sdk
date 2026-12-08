import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutInlinePolicyToPermissionSet = {
  SwbExternalServicePutInlinePolicyToPermissionSet: "SWBExternalService.PutInlinePolicyToPermissionSet",
} as const;
export type XAmzTargetPutInlinePolicyToPermissionSet =
  | (typeof XAmzTargetPutInlinePolicyToPermissionSet)[keyof typeof XAmzTargetPutInlinePolicyToPermissionSet]
  | (string & {});

export const xAmzTargetPutInlinePolicyToPermissionSetSchema: EnumSchema<XAmzTargetPutInlinePolicyToPermissionSet> =
  s.enumOf<XAmzTargetPutInlinePolicyToPermissionSet>(XAmzTargetPutInlinePolicyToPermissionSet);
