import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The permission set provisioning status for an Amazon Web Services account. */
export const ProvisioningStatus = {
  LatestPermissionSetProvisioned: "LATEST_PERMISSION_SET_PROVISIONED",
  LatestPermissionSetNotProvisioned: "LATEST_PERMISSION_SET_NOT_PROVISIONED",
} as const;
export type ProvisioningStatus = (typeof ProvisioningStatus)[keyof typeof ProvisioningStatus] | (string & {});

export const provisioningStatusSchema: EnumSchema<ProvisioningStatus> =
  s.enumOf<ProvisioningStatus>(ProvisioningStatus);
