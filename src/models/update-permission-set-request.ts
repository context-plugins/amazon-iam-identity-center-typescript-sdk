import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePermissionSetRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The ARN of the permission set. */
  permissionSetArn: string;
  /** The description of the PermissionSet. */
  description?: string;
  /**
   * The length of time that the application user sessions are valid for in the ISO-8601 standard.
   */
  sessionDuration?: string;
  /** Used to redirect users within the application during the federation authentication process. */
  relayState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePermissionSetRequestSchema: Schema<UpdatePermissionSetRequest> =
  s.object<UpdatePermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      description: s.optional(s.string()),
      sessionDuration: s.optional(s.string()),
      relayState: s.optional(s.string()),
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        description: "Description",
        sessionDuration: "SessionDuration",
        relayState: "RelayState",
      },
    },
    { additionalProperties: s.json() },
  );
