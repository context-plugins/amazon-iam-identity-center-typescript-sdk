import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGroupResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a group in the identity store. */
  groupId: string;
  /**
   * The Amazon Resource Name (ARN) of the group in the identity store. For example,
   * arn:aws:identitystore:::group/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222.
   */
  groupArn: string;
  /** The revision of the group after the requested update is applied. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupResponseSchema: Schema<UpdateGroupResponse> = s.object<UpdateGroupResponse>(
  {
    identityStoreId: s.string(),
    groupId: s.string(),
    groupArn: s.string(),
    revision: s.string(),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      groupId: "GroupId",
      groupArn: "GroupArn",
      revision: "Revision",
    },
  },
  { additionalProperties: s.json() },
);
