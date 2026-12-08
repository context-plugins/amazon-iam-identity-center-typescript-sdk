import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePermissionSetRequest = {
  /** The name of the PermissionSet. */
  name: string;
  /** The description of the PermissionSet. */
  description?: string;
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The length of time that the application user sessions are valid in the ISO-8601 standard. */
  sessionDuration?: string;
  /** Used to redirect users within the application during the federation authentication process. */
  relayState?: string;
  /** The tags to attach to the new PermissionSet. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPermissionSetRequestSchema: Schema<CreatePermissionSetRequest> =
  s.object<CreatePermissionSetRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      instanceArn: s.string(),
      sessionDuration: s.optional(s.string()),
      relayState: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        name: "Name",
        description: "Description",
        instanceArn: "InstanceArn",
        sessionDuration: "SessionDuration",
        relayState: "RelayState",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
