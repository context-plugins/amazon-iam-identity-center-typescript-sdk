import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountsForProvisionedPermissionSet = {
  SwbExternalServiceListAccountsForProvisionedPermissionSet:
    "SWBExternalService.ListAccountsForProvisionedPermissionSet",
} as const;
export type XAmzTargetListAccountsForProvisionedPermissionSet =
  | (typeof XAmzTargetListAccountsForProvisionedPermissionSet)[keyof typeof XAmzTargetListAccountsForProvisionedPermissionSet]
  | (string & {});

export const xAmzTargetListAccountsForProvisionedPermissionSetSchema: EnumSchema<XAmzTargetListAccountsForProvisionedPermissionSet> =
  s.enumOf<XAmzTargetListAccountsForProvisionedPermissionSet>(
    XAmzTargetListAccountsForProvisionedPermissionSet,
  );
