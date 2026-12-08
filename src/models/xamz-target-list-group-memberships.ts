import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGroupMemberships = {
  AwsIdentityStoreListGroupMemberships: "AWSIdentityStore.ListGroupMemberships",
} as const;
export type XAmzTargetListGroupMemberships =
  | (typeof XAmzTargetListGroupMemberships)[keyof typeof XAmzTargetListGroupMemberships]
  | (string & {});

export const xAmzTargetListGroupMembershipsSchema: EnumSchema<XAmzTargetListGroupMemberships> =
  s.enumOf<XAmzTargetListGroupMemberships>(XAmzTargetListGroupMemberships);
