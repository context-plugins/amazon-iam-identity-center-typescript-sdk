import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePermissionSetProvisioningStatusRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /**
   * The identifier that is provided by the ProvisionPermissionSet call to retrieve the current
   * status of the provisioning workflow.
   */
  provisionPermissionSetRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePermissionSetProvisioningStatusRequestSchema: Schema<DescribePermissionSetProvisioningStatusRequest> =
  s.object<DescribePermissionSetProvisioningStatusRequest>(
    {
      instanceArn: s.string(),
      provisionPermissionSetRequestId: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        provisionPermissionSetRequestId: "ProvisionPermissionSetRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
