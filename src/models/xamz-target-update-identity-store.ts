import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateIdentityStore = {
  AwsIdentityStoreUpdateIdentityStore: "AWSIdentityStore.UpdateIdentityStore",
} as const;
export type XAmzTargetUpdateIdentityStore =
  | (typeof XAmzTargetUpdateIdentityStore)[keyof typeof XAmzTargetUpdateIdentityStore]
  | (string & {});

export const xAmzTargetUpdateIdentityStoreSchema: EnumSchema<XAmzTargetUpdateIdentityStore> =
  s.enumOf<XAmzTargetUpdateIdentityStore>(XAmzTargetUpdateIdentityStore);
