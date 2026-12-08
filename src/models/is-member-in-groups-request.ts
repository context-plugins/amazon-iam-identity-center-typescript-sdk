import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberIdSchema, type MemberId } from "./member-id.js";

export type IsMemberInGroupsRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /** Exactly one member is set. */
  memberId: MemberId;
  /**
   * A list of identifiers for groups in the identity store. You can specify each group by ID or by
   * Amazon Resource Name (ARN). For example, group ID a1b2c3d4-5678-90ab-cdef-EXAMPLE22222 or group
   * ARN arn:aws:identitystore:::group/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222.
   */
  groupIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const isMemberInGroupsRequestSchema: Schema<IsMemberInGroupsRequest> =
  s.object<IsMemberInGroupsRequest>(
    {
      identityStoreId: s.string(),
      memberId: memberIdSchema,
      groupIds: s.array(s.string()),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        memberId: "MemberId",
        groupIds: "GroupIds",
      },
    },
    { additionalProperties: s.json() },
  );
