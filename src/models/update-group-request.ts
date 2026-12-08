import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeOperationSchema, type AttributeOperation } from "./attribute-operation.js";

export type UpdateGroupRequest = {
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
   * A list of AttributeOperation objects to apply to the requested group. These operations might
   * add, replace, or remove an attribute. For more information on the attributes that can be added,
   * replaced, or removed, see Group.
   */
  operations: AttributeOperation[];
  /**
   * The expected current revision of the group. When you provide this value, the update is applied
   * only if it matches the current revision of the group in the identity store, which prevents you
   * from overwriting concurrent changes. If the value doesn't match, the operation fails with a
   * ConflictException. If you don't provide this value, the update is applied unconditionally.
   */
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupRequestSchema: Schema<UpdateGroupRequest> = s.object<UpdateGroupRequest>(
  {
    identityStoreId: s.string(),
    groupId: s.string(),
    operations: s.array(s.lazy(() => attributeOperationSchema)),
    revision: s.optional(s.string()),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      groupId: "GroupId",
      operations: "Operations",
      revision: "Revision",
    },
  },
  { additionalProperties: s.json() },
);
