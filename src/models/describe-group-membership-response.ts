import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberIdSchema, type MemberId } from "./member-id.js";

export type DescribeGroupMembershipResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a GroupMembership in an identity store. */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the group membership in the identity store. For example,
   * arn:aws:identitystore:::membership/a1b2c3d4-5678-90ab-cdef-EXAMPLE33333.
   */
  membershipArn: string;
  /** The identifier for a group in the identity store. */
  groupId: string;
  /** Exactly one member is set. */
  memberId: MemberId;
  /** The date and time the group membership was created. */
  createdAt?: Date;
  /** The date and time the group membership was last updated. */
  updatedAt?: Date;
  /** The identifier of the user or system that created the group membership. */
  createdBy?: string;
  /** The identifier of the user or system that last updated the group membership. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGroupMembershipResponseSchema: Schema<DescribeGroupMembershipResponse> =
  s.object<DescribeGroupMembershipResponse>(
    {
      identityStoreId: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      groupId: s.string(),
      memberId: memberIdSchema,
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        membershipId: "MembershipId",
        membershipArn: "MembershipArn",
        groupId: "GroupId",
        memberId: "MemberId",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        createdBy: "CreatedBy",
        updatedBy: "UpdatedBy",
      },
    },
    { additionalProperties: s.json() },
  );
