import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the resource not found exception. */
export const ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException = {
  KmsNotFoundException: "KMS_NotFoundException",
} as const;
export type ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException =
  | (typeof ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException)[keyof typeof ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException]
  | (string & {});

export const reasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageExceptionSchema: EnumSchema<ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException> =
  s.enumOf<ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException>(
    ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException,
  );
