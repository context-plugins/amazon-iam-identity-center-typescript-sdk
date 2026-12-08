import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAttachManagedPolicyToPermissionSet = {
  SwbExternalServiceAttachManagedPolicyToPermissionSet:
    "SWBExternalService.AttachManagedPolicyToPermissionSet",
} as const;
export type XAmzTargetAttachManagedPolicyToPermissionSet =
  | (typeof XAmzTargetAttachManagedPolicyToPermissionSet)[keyof typeof XAmzTargetAttachManagedPolicyToPermissionSet]
  | (string & {});

export const xAmzTargetAttachManagedPolicyToPermissionSetSchema: EnumSchema<XAmzTargetAttachManagedPolicyToPermissionSet> =
  s.enumOf<XAmzTargetAttachManagedPolicyToPermissionSet>(XAmzTargetAttachManagedPolicyToPermissionSet);
