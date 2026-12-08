import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGroup = {
  AwsIdentityStoreDescribeGroup: "AWSIdentityStore.DescribeGroup",
} as const;
export type XAmzTargetDescribeGroup =
  | (typeof XAmzTargetDescribeGroup)[keyof typeof XAmzTargetDescribeGroup]
  | (string & {});

export const xAmzTargetDescribeGroupSchema: EnumSchema<XAmzTargetDescribeGroup> =
  s.enumOf<XAmzTargetDescribeGroup>(XAmzTargetDescribeGroup);
