import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGroupMembershipsForMember = {
  AwsIdentityStoreListGroupMembershipsForMember: "AWSIdentityStore.ListGroupMembershipsForMember",
} as const;
export type XAmzTargetListGroupMembershipsForMember =
  | (typeof XAmzTargetListGroupMembershipsForMember)[keyof typeof XAmzTargetListGroupMembershipsForMember]
  | (string & {});

export const xAmzTargetListGroupMembershipsForMemberSchema: EnumSchema<XAmzTargetListGroupMembershipsForMember> =
  s.enumOf<XAmzTargetListGroupMembershipsForMember>(XAmzTargetListGroupMembershipsForMember);
