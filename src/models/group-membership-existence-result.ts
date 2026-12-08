import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberIdSchema, type MemberId } from "./member-id.js";

export type GroupMembershipExistenceResult = {
  /** The identifier for a group in the identity store. */
  groupId?: string;
  /** Exactly one member is set. */
  memberId?: MemberId;
  /** Indicates whether a membership relation exists or not. */
  membershipExists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembershipExistenceResultSchema: Schema<GroupMembershipExistenceResult> =
  s.object<GroupMembershipExistenceResult>(
    {
      groupId: s.optional(s.string()),
      memberId: s.optional(s.lazy(() => memberIdSchema)),
      membershipExists: s.optional(s.boolean()),
      _keysMap: {
        groupId: "GroupId",
        memberId: "MemberId",
        membershipExists: "MembershipExists",
      },
    },
    { additionalProperties: s.json() },
  );
