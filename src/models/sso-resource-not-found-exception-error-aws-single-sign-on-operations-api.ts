import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageExceptionSchema,
  type ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException,
} from "./reason-kms-not-found-exception-without-kms-invalid-key-usage-exception.js";

export type SsoResourceNotFoundExceptionErrorAwsSingleSignOnOperationsApi = {
  message?: string;
  /** The reason for the resource not found exception. */
  reason?: ReasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssoResourceNotFoundExceptionErrorAwsSingleSignOnOperationsApiSchema: Schema<SsoResourceNotFoundExceptionErrorAwsSingleSignOnOperationsApi> =
  s.object<SsoResourceNotFoundExceptionErrorAwsSingleSignOnOperationsApi>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonKmsNotFoundExceptionWithoutKmsInvalidKeyUsageExceptionSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
