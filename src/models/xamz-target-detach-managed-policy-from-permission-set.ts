import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachManagedPolicyFromPermissionSet = {
  SwbExternalServiceDetachManagedPolicyFromPermissionSet:
    "SWBExternalService.DetachManagedPolicyFromPermissionSet",
} as const;
export type XAmzTargetDetachManagedPolicyFromPermissionSet =
  | (typeof XAmzTargetDetachManagedPolicyFromPermissionSet)[keyof typeof XAmzTargetDetachManagedPolicyFromPermissionSet]
  | (string & {});

export const xAmzTargetDetachManagedPolicyFromPermissionSetSchema: EnumSchema<XAmzTargetDetachManagedPolicyFromPermissionSet> =
  s.enumOf<XAmzTargetDetachManagedPolicyFromPermissionSet>(XAmzTargetDetachManagedPolicyFromPermissionSet);
