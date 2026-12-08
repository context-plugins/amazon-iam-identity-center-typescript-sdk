import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGroups = {
  AwsIdentityStoreListGroups: "AWSIdentityStore.ListGroups",
} as const;
export type XAmzTargetListGroups =
  | (typeof XAmzTargetListGroups)[keyof typeof XAmzTargetListGroups]
  | (string & {});

export const xAmzTargetListGroupsSchema: EnumSchema<XAmzTargetListGroups> =
  s.enumOf<XAmzTargetListGroups>(XAmzTargetListGroups);
