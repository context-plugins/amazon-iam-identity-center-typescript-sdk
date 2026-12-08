import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPermissionSetProvisioningStatus = {
  SwbExternalServiceListPermissionSetProvisioningStatus:
    "SWBExternalService.ListPermissionSetProvisioningStatus",
} as const;
export type XAmzTargetListPermissionSetProvisioningStatus =
  | (typeof XAmzTargetListPermissionSetProvisioningStatus)[keyof typeof XAmzTargetListPermissionSetProvisioningStatus]
  | (string & {});

export const xAmzTargetListPermissionSetProvisioningStatusSchema: EnumSchema<XAmzTargetListPermissionSetProvisioningStatus> =
  s.enumOf<XAmzTargetListPermissionSetProvisioningStatus>(XAmzTargetListPermissionSetProvisioningStatus);
