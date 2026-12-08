import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGroupMembershipResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a newly created GroupMembership in an identity store. */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the newly created group membership in the identity store. For
   * example, arn:aws:identitystore:::membership/a1b2c3d4-5678-90ab-cdef-EXAMPLE33333.
   */
  membershipArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupMembershipResponseSchema: Schema<CreateGroupMembershipResponse> =
  s.object<CreateGroupMembershipResponse>(
    {
      identityStoreId: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        membershipId: "MembershipId",
        membershipArn: "MembershipArn",
      },
    },
    { additionalProperties: s.json() },
  );
