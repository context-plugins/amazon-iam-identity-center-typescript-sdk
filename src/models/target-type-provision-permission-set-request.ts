import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity type for which the assignment will be created. */
export const TargetTypeProvisionPermissionSetRequest = {
  AwsAccount: "AWS_ACCOUNT",
  AllProvisionedAccounts: "ALL_PROVISIONED_ACCOUNTS",
} as const;
export type TargetTypeProvisionPermissionSetRequest =
  | (typeof TargetTypeProvisionPermissionSetRequest)[keyof typeof TargetTypeProvisionPermissionSetRequest]
  | (string & {});

export const targetTypeProvisionPermissionSetRequestSchema: EnumSchema<TargetTypeProvisionPermissionSetRequest> =
  s.enumOf<TargetTypeProvisionPermissionSetRequest>(TargetTypeProvisionPermissionSetRequest);
