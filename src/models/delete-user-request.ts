import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * The identifier for a user in the identity store. You can specify the user by ID or by Amazon
   * Resource Name (ARN). For example, user ID a1b2c3d4-5678-90ab-cdef-EXAMPLE11111 or user ARN
   * arn:aws:identitystore:::user/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111.
   */
  userId: string;
  /**
   * The expected current revision of the user. When you provide this value, the user is deleted
   * only if it matches the current revision of the user in the identity store. If the value doesn't
   * match, the operation fails with a ConflictException. If you don't provide this value, the user
   * is deleted regardless of its current revision.
   */
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserRequestSchema: Schema<DeleteUserRequest> = s.object<DeleteUserRequest>(
  {
    identityStoreId: s.string(),
    userId: s.string(),
    revision: s.optional(s.string()),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      userId: "UserId",
      revision: "Revision",
    },
  },
  { additionalProperties: s.json() },
);
