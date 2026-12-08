import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for an access denial when returned by KMS while accessing a Customer Managed
 * KMS key. For non-KMS access-denied errors, this field is not included.
 */
export const ReasonAwsSingleSignOnAwsSsoIdentityStoreApi = {
  KmsAccessDenied: "KMS_ACCESS_DENIED",
} as const;
export type ReasonAwsSingleSignOnAwsSsoIdentityStoreApi =
  | (typeof ReasonAwsSingleSignOnAwsSsoIdentityStoreApi)[keyof typeof ReasonAwsSingleSignOnAwsSsoIdentityStoreApi]
  | (string & {});

export const reasonAwsSingleSignOnAwsSsoIdentityStoreApiSchema: EnumSchema<ReasonAwsSingleSignOnAwsSsoIdentityStoreApi> =
  s.enumOf<ReasonAwsSingleSignOnAwsSsoIdentityStoreApi>(ReasonAwsSingleSignOnAwsSsoIdentityStoreApi);
