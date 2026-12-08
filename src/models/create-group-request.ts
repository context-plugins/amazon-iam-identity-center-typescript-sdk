import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGroupRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * A string containing the name of the group. This value is commonly displayed when the group is
   * referenced. Administrator and AWSAdministrators are reserved names and can't be used for users
   * or groups.
   */
  displayName?: string;
  /** A string containing the description of the group. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupRequestSchema: Schema<CreateGroupRequest> = s.object<CreateGroupRequest>(
  {
    identityStoreId: s.string(),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      displayName: "DisplayName",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
