import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePermissionSetProvisioningStatus = {
  SwbExternalServiceDescribePermissionSetProvisioningStatus:
    "SWBExternalService.DescribePermissionSetProvisioningStatus",
} as const;
export type XAmzTargetDescribePermissionSetProvisioningStatus =
  | (typeof XAmzTargetDescribePermissionSetProvisioningStatus)[keyof typeof XAmzTargetDescribePermissionSetProvisioningStatus]
  | (string & {});

export const xAmzTargetDescribePermissionSetProvisioningStatusSchema: EnumSchema<XAmzTargetDescribePermissionSetProvisioningStatus> =
  s.enumOf<XAmzTargetDescribePermissionSetProvisioningStatus>(
    XAmzTargetDescribePermissionSetProvisioningStatus,
  );
