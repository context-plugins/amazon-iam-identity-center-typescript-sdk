import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGroupMembershipRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * The identifier for a GroupMembership in an identity store. You can specify the group membership
   * by ID or by Amazon Resource Name (ARN). For example, membership ID
   * a1b2c3d4-5678-90ab-cdef-EXAMPLE33333 or membership ARN
   * arn:aws:identitystore:::membership/a1b2c3d4-5678-90ab-cdef-EXAMPLE33333.
   */
  membershipId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGroupMembershipRequestSchema: Schema<DescribeGroupMembershipRequest> =
  s.object<DescribeGroupMembershipRequest>(
    {
      identityStoreId: s.string(),
      membershipId: s.string(),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        membershipId: "MembershipId",
      },
    },
    { additionalProperties: s.json() },
  );
