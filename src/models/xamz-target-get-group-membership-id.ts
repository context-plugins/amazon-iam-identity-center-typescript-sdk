import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetGroupMembershipId = {
  AwsIdentityStoreGetGroupMembershipId: "AWSIdentityStore.GetGroupMembershipId",
} as const;
export type XAmzTargetGetGroupMembershipId =
  | (typeof XAmzTargetGetGroupMembershipId)[keyof typeof XAmzTargetGetGroupMembershipId]
  | (string & {});

export const xAmzTargetGetGroupMembershipIdSchema: EnumSchema<XAmzTargetGetGroupMembershipId> =
  s.enumOf<XAmzTargetGetGroupMembershipId>(XAmzTargetGetGroupMembershipId);
