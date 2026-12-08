import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGroupMembership = {
  AwsIdentityStoreDescribeGroupMembership: "AWSIdentityStore.DescribeGroupMembership",
} as const;
export type XAmzTargetDescribeGroupMembership =
  | (typeof XAmzTargetDescribeGroupMembership)[keyof typeof XAmzTargetDescribeGroupMembership]
  | (string & {});

export const xAmzTargetDescribeGroupMembershipSchema: EnumSchema<XAmzTargetDescribeGroupMembership> =
  s.enumOf<XAmzTargetDescribeGroupMembership>(XAmzTargetDescribeGroupMembership);
