import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPermissionSetsProvisionedToAccount = {
  SwbExternalServiceListPermissionSetsProvisionedToAccount:
    "SWBExternalService.ListPermissionSetsProvisionedToAccount",
} as const;
export type XAmzTargetListPermissionSetsProvisionedToAccount =
  | (typeof XAmzTargetListPermissionSetsProvisionedToAccount)[keyof typeof XAmzTargetListPermissionSetsProvisionedToAccount]
  | (string & {});

export const xAmzTargetListPermissionSetsProvisionedToAccountSchema: EnumSchema<XAmzTargetListPermissionSetsProvisionedToAccount> =
  s.enumOf<XAmzTargetListPermissionSetsProvisionedToAccount>(
    XAmzTargetListPermissionSetsProvisionedToAccount,
  );
