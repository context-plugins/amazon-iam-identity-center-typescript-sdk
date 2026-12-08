import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUser = {
  AwsIdentityStoreDescribeUser: "AWSIdentityStore.DescribeUser",
} as const;
export type XAmzTargetDescribeUser =
  | (typeof XAmzTargetDescribeUser)[keyof typeof XAmzTargetDescribeUser]
  | (string & {});

export const xAmzTargetDescribeUserSchema: EnumSchema<XAmzTargetDescribeUser> =
  s.enumOf<XAmzTargetDescribeUser>(XAmzTargetDescribeUser);
