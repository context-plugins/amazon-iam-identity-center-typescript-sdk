import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi = {
  SwbExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet:
    "SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet",
} as const;
export type XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi =
  | (typeof XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi)[keyof typeof XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi>(
    XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi,
  );
