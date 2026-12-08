import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonKmsThrottlingExceptionSchema,
  type ReasonKmsThrottlingException,
} from "./reason-kms-throttling-exception.js";

export type ThrottlingExceptionError = {
  message?: string;
  /** The reason for the throttling exception. */
  reason?: ReasonKmsThrottlingException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonKmsThrottlingExceptionSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
