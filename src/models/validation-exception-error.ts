import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonKmsInvalidKeyUsageExceptionSchema,
  type ReasonKmsInvalidKeyUsageException,
} from "./reason-kms-invalid-key-usage-exception.js";

export type ValidationExceptionError = {
  message?: string;
  /** The reason for the validation exception. */
  reason?: ReasonKmsInvalidKeyUsageException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonKmsInvalidKeyUsageExceptionSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
