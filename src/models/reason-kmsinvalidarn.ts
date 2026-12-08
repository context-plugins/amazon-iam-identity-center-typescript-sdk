import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for the validation error when the service is unable to access a Customer
 * Managed KMS key. For non-KMS permission errors, this field is not included.
 */
export const ReasonKmsinvalidarn = {
  KmsInvalidArn: "KMS_INVALID_ARN",
  KmsInvalidKeyUsage: "KMS_INVALID_KEY_USAGE",
  KmsInvalidState: "KMS_INVALID_STATE",
  KmsDisabled: "KMS_DISABLED",
} as const;
export type ReasonKmsinvalidarn =
  | (typeof ReasonKmsinvalidarn)[keyof typeof ReasonKmsinvalidarn]
  | (string & {});

export const reasonKmsinvalidarnSchema: EnumSchema<ReasonKmsinvalidarn> =
  s.enumOf<ReasonKmsinvalidarn>(ReasonKmsinvalidarn);
