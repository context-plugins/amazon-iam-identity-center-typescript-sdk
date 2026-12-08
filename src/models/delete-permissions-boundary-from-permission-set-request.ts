import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePermissionsBoundaryFromPermissionSetRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** The ARN of the PermissionSet. */
  permissionSetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePermissionsBoundaryFromPermissionSetRequestSchema: Schema<DeletePermissionsBoundaryFromPermissionSetRequest> =
  s.object<DeletePermissionsBoundaryFromPermissionSetRequest>(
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
