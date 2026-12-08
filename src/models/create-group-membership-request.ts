import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberIdSchema, type MemberId } from "./member-id.js";

export type CreateGroupMembershipRequest = {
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
  /** Exactly one member is set. */
  memberId: MemberId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupMembershipRequestSchema: Schema<CreateGroupMembershipRequest> =
  s.object<CreateGroupMembershipRequest>(
    {
      identityStoreId: s.string(),
      groupId: s.string(),
      memberId: memberIdSchema,
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        groupId: "GroupId",
        memberId: "MemberId",
      },
    },
    { additionalProperties: s.json() },
  );
