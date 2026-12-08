import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet = {
  SwbExternalServiceListCustomerManagedPolicyReferencesInPermissionSet:
    "SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet",
} as const;
export type XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet =
  | (typeof XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet)[keyof typeof XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet]
  | (string & {});

export const xAmzTargetListCustomerManagedPolicyReferencesInPermissionSetSchema: EnumSchema<XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet> =
  s.enumOf<XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet>(
    XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet,
  );
