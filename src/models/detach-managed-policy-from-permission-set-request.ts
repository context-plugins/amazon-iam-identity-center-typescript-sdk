import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachManagedPolicyFromPermissionSetRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The ARN of the PermissionSet from which the policy should be detached. */
  permissionSetArn: string;
  /** The Amazon Web Services managed policy ARN to be detached from a permission set. */
  managedPolicyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachManagedPolicyFromPermissionSetRequestSchema: Schema<DetachManagedPolicyFromPermissionSetRequest> =
  s.object<DetachManagedPolicyFromPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      managedPolicyArn: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        managedPolicyArn: "ManagedPolicyArn",
      },
    },
    { additionalProperties: s.json() },
  );
