import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for a resource not found error when the service is unable to access a
 * Customer Managed KMS key. For non-KMS permission errors, this field is not included.
 */
export const ReasonKmskeynotfound = {
  KmsKeyNotFound: "KMS_KEY_NOT_FOUND",
} as const;
export type ReasonKmskeynotfound =
  | (typeof ReasonKmskeynotfound)[keyof typeof ReasonKmskeynotfound]
  | (string & {});

export const reasonKmskeynotfoundSchema: EnumSchema<ReasonKmskeynotfound> =
  s.enumOf<ReasonKmskeynotfound>(ReasonKmskeynotfound);
