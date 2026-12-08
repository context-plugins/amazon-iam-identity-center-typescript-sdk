import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGroupRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * The identifier for a group in the identity store. You can specify the group by ID or by Amazon
   * Resource Name (ARN). For example, group ID a1b2c3d4-5678-90ab-cdef-EXAMPLE22222 or group ARN
   * arn:aws:identitystore:::group/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222.
   */
  groupId: string;
  /**
   * The expected current revision of the group. When you provide this value, the group is deleted
   * only if it matches the current revision of the group in the identity store. If the value
   * doesn't match, the operation fails with a ConflictException. If you don't provide this value,
   * the group is deleted regardless of its current revision.
   */
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGroupRequestSchema: Schema<DeleteGroupRequest> = s.object<DeleteGroupRequest>(
  {
    identityStoreId: s.string(),
    groupId: s.string(),
    revision: s.optional(s.string()),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      groupId: "GroupId",
      revision: "Revision",
    },
  },
  { additionalProperties: s.json() },
);
