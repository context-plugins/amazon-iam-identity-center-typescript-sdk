import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A string that uniquely identifies a reason for the error. */
export const ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi = {
  KmsNotFoundException: "KMS_NotFoundException",
  KmsInvalidKeyUsageException: "KMS_InvalidKeyUsageException",
  KmsInvalidStateException: "KMS_InvalidStateException",
  KmsDisabledException: "KMS_DisabledException",
} as const;
export type ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi =
  | (typeof ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi)[keyof typeof ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi]
  | (string & {});

export const reasonKmsNotFoundExceptionAwsSingleSignOnOperationsApiSchema: EnumSchema<ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi> =
  s.enumOf<ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi>(
    ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi,
  );
