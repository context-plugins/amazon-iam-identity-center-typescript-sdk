import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUser = {
  AwsIdentityStoreCreateUser: "AWSIdentityStore.CreateUser",
} as const;
export type XAmzTargetCreateUser =
  | (typeof XAmzTargetCreateUser)[keyof typeof XAmzTargetCreateUser]
  | (string & {});

export const xAmzTargetCreateUserSchema: EnumSchema<XAmzTargetCreateUser> =
  s.enumOf<XAmzTargetCreateUser>(XAmzTargetCreateUser);
