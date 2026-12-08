import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserId = {
  AwsIdentityStoreGetUserId: "AWSIdentityStore.GetUserId",
} as const;
export type XAmzTargetGetUserId =
  | (typeof XAmzTargetGetUserId)[keyof typeof XAmzTargetGetUserId]
  | (string & {});

export const xAmzTargetGetUserIdSchema: EnumSchema<XAmzTargetGetUserId> =
  s.enumOf<XAmzTargetGetUserId>(XAmzTargetGetUserId);
