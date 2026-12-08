import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PermissionSet = {
  /** The name of the permission set. */
  name?: string;
  /**
   * The ARN of the permission set. For more information about ARNs, see Amazon Resource Names
   * (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services General Reference.
   */
  permissionSetArn?: string;
  /** The description of the PermissionSet. */
  description?: string;
  /** The date that the permission set was created. */
  createdDate?: Date;
  /**
   * The length of time that the application user sessions are valid for in the ISO-8601 standard.
   */
  sessionDuration?: string;
  /** Used to redirect users within the application during the federation authentication process. */
  relayState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionSetSchema: Schema<PermissionSet> = s.object<PermissionSet>(
  {
    name: s.optional(s.string()),
    permissionSetArn: s.optional(s.string()),
    description: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    sessionDuration: s.optional(s.string()),
    relayState: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      permissionSetArn: "PermissionSetArn",
      description: "Description",
      createdDate: "CreatedDate",
      sessionDuration: "SessionDuration",
      relayState: "RelayState",
    },
  },
  { additionalProperties: s.json() },
);
