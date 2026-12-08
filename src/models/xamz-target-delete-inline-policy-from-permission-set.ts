import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInlinePolicyFromPermissionSet = {
  SwbExternalServiceDeleteInlinePolicyFromPermissionSet:
    "SWBExternalService.DeleteInlinePolicyFromPermissionSet",
} as const;
export type XAmzTargetDeleteInlinePolicyFromPermissionSet =
  | (typeof XAmzTargetDeleteInlinePolicyFromPermissionSet)[keyof typeof XAmzTargetDeleteInlinePolicyFromPermissionSet]
  | (string & {});

export const xAmzTargetDeleteInlinePolicyFromPermissionSetSchema: EnumSchema<XAmzTargetDeleteInlinePolicyFromPermissionSet> =
  s.enumOf<XAmzTargetDeleteInlinePolicyFromPermissionSet>(XAmzTargetDeleteInlinePolicyFromPermissionSet);
