import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet = {
  SwbExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet:
    "SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet",
} as const;
export type XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet =
  | (typeof XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet)[keyof typeof XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet]
  | (string & {});

export const xAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSetSchema: EnumSchema<XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet> =
  s.enumOf<XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet>(
    XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet,
  );
