import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInlinePolicyFromPermissionSetRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The ARN of the permission set that will be used to remove access. */
  permissionSetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInlinePolicyFromPermissionSetRequestSchema: Schema<DeleteInlinePolicyFromPermissionSetRequest> =
  s.object<DeleteInlinePolicyFromPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
      },
    },
    { additionalProperties: s.json() },
  );
