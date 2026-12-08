import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnIdentityStoreApi = {
  AwsIdentityStoreDescribeIdentityStore: "AWSIdentityStore.DescribeIdentityStore",
} as const;
export type XAmzTargetAwsSingleSignOnIdentityStoreApi =
  | (typeof XAmzTargetAwsSingleSignOnIdentityStoreApi)[keyof typeof XAmzTargetAwsSingleSignOnIdentityStoreApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnIdentityStoreApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnIdentityStoreApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnIdentityStoreApi>(XAmzTargetAwsSingleSignOnIdentityStoreApi);
