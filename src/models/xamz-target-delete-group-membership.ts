import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGroupMembership = {
  AwsIdentityStoreDeleteGroupMembership: "AWSIdentityStore.DeleteGroupMembership",
} as const;
export type XAmzTargetDeleteGroupMembership =
  | (typeof XAmzTargetDeleteGroupMembership)[keyof typeof XAmzTargetDeleteGroupMembership]
  | (string & {});

export const xAmzTargetDeleteGroupMembershipSchema: EnumSchema<XAmzTargetDeleteGroupMembership> =
  s.enumOf<XAmzTargetDeleteGroupMembership>(XAmzTargetDeleteGroupMembership);
