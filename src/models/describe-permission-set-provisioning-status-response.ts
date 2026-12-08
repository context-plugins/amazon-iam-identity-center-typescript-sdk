import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionSetProvisioningStatusSchema,
  type PermissionSetProvisioningStatus,
} from "./permission-set-provisioning-status.js";

export type DescribePermissionSetProvisioningStatusResponse = {
  permissionSetProvisioningStatus?: PermissionSetProvisioningStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePermissionSetProvisioningStatusResponseSchema: Schema<DescribePermissionSetProvisioningStatusResponse> =
  s.object<DescribePermissionSetProvisioningStatusResponse>(
    {
      permissionSetProvisioningStatus: s.optional(s.lazy(() => permissionSetProvisioningStatusSchema)),
      _keysMap: {
        permissionSetProvisioningStatus: "PermissionSetProvisioningStatus",
      },
    },
    { additionalProperties: s.json() },
  );
