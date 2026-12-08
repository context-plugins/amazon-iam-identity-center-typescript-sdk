import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGroupMembership = {
  AwsIdentityStoreCreateGroupMembership: "AWSIdentityStore.CreateGroupMembership",
} as const;
export type XAmzTargetCreateGroupMembership =
  | (typeof XAmzTargetCreateGroupMembership)[keyof typeof XAmzTargetCreateGroupMembership]
  | (string & {});

export const xAmzTargetCreateGroupMembershipSchema: EnumSchema<XAmzTargetCreateGroupMembership> =
  s.enumOf<XAmzTargetCreateGroupMembership>(XAmzTargetCreateGroupMembership);
