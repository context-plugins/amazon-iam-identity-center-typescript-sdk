import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIdentityStores = {
  AwsIdentityStoreListIdentityStores: "AWSIdentityStore.ListIdentityStores",
} as const;
export type XAmzTargetListIdentityStores =
  | (typeof XAmzTargetListIdentityStores)[keyof typeof XAmzTargetListIdentityStores]
  | (string & {});

export const xAmzTargetListIdentityStoresSchema: EnumSchema<XAmzTargetListIdentityStores> =
  s.enumOf<XAmzTargetListIdentityStores>(XAmzTargetListIdentityStores);
