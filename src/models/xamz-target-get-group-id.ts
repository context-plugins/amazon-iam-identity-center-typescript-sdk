import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetGroupId = {
  AwsIdentityStoreGetGroupId: "AWSIdentityStore.GetGroupId",
} as const;
export type XAmzTargetGetGroupId =
  | (typeof XAmzTargetGetGroupId)[keyof typeof XAmzTargetGetGroupId]
  | (string & {});

export const xAmzTargetGetGroupIdSchema: EnumSchema<XAmzTargetGetGroupId> =
  s.enumOf<XAmzTargetGetGroupId>(XAmzTargetGetGroupId);
