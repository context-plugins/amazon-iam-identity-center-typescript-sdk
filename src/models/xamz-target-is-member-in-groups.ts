import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetIsMemberInGroups = {
  AwsIdentityStoreIsMemberInGroups: "AWSIdentityStore.IsMemberInGroups",
} as const;
export type XAmzTargetIsMemberInGroups =
  | (typeof XAmzTargetIsMemberInGroups)[keyof typeof XAmzTargetIsMemberInGroups]
  | (string & {});

export const xAmzTargetIsMemberInGroupsSchema: EnumSchema<XAmzTargetIsMemberInGroups> =
  s.enumOf<XAmzTargetIsMemberInGroups>(XAmzTargetIsMemberInGroups);
