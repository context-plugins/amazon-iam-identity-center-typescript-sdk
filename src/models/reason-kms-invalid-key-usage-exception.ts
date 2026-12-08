import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the validation exception. */
export const ReasonKmsInvalidKeyUsageException = {
  KmsInvalidKeyUsageException: "KMS_InvalidKeyUsageException",
  KmsInvalidStateException: "KMS_InvalidStateException",
  KmsDisabledException: "KMS_DisabledException",
} as const;
export type ReasonKmsInvalidKeyUsageException =
  | (typeof ReasonKmsInvalidKeyUsageException)[keyof typeof ReasonKmsInvalidKeyUsageException]
  | (string & {});

export const reasonKmsInvalidKeyUsageExceptionSchema: EnumSchema<ReasonKmsInvalidKeyUsageException> =
  s.enumOf<ReasonKmsInvalidKeyUsageException>(ReasonKmsInvalidKeyUsageException);
