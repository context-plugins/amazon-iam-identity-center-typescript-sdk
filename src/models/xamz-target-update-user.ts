import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUser = {
  AwsIdentityStoreUpdateUser: "AWSIdentityStore.UpdateUser",
} as const;
export type XAmzTargetUpdateUser =
  | (typeof XAmzTargetUpdateUser)[keyof typeof XAmzTargetUpdateUser]
  | (string & {});

export const xAmzTargetUpdateUserSchema: EnumSchema<XAmzTargetUpdateUser> =
  s.enumOf<XAmzTargetUpdateUser>(XAmzTargetUpdateUser);
