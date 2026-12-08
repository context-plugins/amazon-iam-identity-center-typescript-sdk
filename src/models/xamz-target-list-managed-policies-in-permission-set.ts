import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListManagedPoliciesInPermissionSet = {
  SwbExternalServiceListManagedPoliciesInPermissionSet:
    "SWBExternalService.ListManagedPoliciesInPermissionSet",
} as const;
export type XAmzTargetListManagedPoliciesInPermissionSet =
  | (typeof XAmzTargetListManagedPoliciesInPermissionSet)[keyof typeof XAmzTargetListManagedPoliciesInPermissionSet]
  | (string & {});

export const xAmzTargetListManagedPoliciesInPermissionSetSchema: EnumSchema<XAmzTargetListManagedPoliciesInPermissionSet> =
  s.enumOf<XAmzTargetListManagedPoliciesInPermissionSet>(XAmzTargetListManagedPoliciesInPermissionSet);
