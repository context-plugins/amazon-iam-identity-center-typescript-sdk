import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi = {
  AwsIdentityStoreIsMemberInGroups: "AWSIdentityStore.IsMemberInGroups",
} as const;
export type XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi =
  | (typeof XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi)[keyof typeof XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi>(XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi);
