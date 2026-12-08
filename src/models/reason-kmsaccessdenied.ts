import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for an access denial when returned by KMS while accessing a Customer Managed
 * KMS key. For non-KMS access-denied errors, this field is not included.
 */
export const ReasonKmsaccessdenied = {
  KmsAccessDenied: "KMS_ACCESS_DENIED",
} as const;
export type ReasonKmsaccessdenied =
  | (typeof ReasonKmsaccessdenied)[keyof typeof ReasonKmsaccessdenied]
  | (string & {});

export const reasonKmsaccessdeniedSchema: EnumSchema<ReasonKmsaccessdenied> =
  s.enumOf<ReasonKmsaccessdenied>(ReasonKmsaccessdenied);
