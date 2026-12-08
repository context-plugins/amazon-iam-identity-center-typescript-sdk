import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status object for the permission set provisioning operation. */
export const ProvisioningStatusListPermissionSetsProvisionedToAccountRequest = {
  LatestPermissionSetProvisioned: "LATEST_PERMISSION_SET_PROVISIONED",
  LatestPermissionSetNotProvisioned: "LATEST_PERMISSION_SET_NOT_PROVISIONED",
} as const;
export type ProvisioningStatusListPermissionSetsProvisionedToAccountRequest =
  | (typeof ProvisioningStatusListPermissionSetsProvisionedToAccountRequest)[keyof typeof ProvisioningStatusListPermissionSetsProvisionedToAccountRequest]
  | (string & {});

export const provisioningStatusListPermissionSetsProvisionedToAccountRequestSchema: EnumSchema<ProvisioningStatusListPermissionSetsProvisionedToAccountRequest> =
  s.enumOf<ProvisioningStatusListPermissionSetsProvisionedToAccountRequest>(
    ProvisioningStatusListPermissionSetsProvisionedToAccountRequest,
  );
