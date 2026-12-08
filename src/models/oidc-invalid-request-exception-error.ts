import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonKmsNotFoundExceptionAwsSingleSignOnOperationsApiSchema,
  type ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi,
} from "./reason-kms-not-found-exception-aws-single-sign-on-operations-api.js";

export type OidcInvalidRequestExceptionError = {
  /** Single error code. For this exception the value will be invalid_request. */
  error?: string;
  /** A string that uniquely identifies a reason for the error. */
  reason?: ReasonKmsNotFoundExceptionAwsSingleSignOnOperationsApi;
  /**
   * Human-readable text providing additional information, used to assist the client developer in
   * understanding the error that occurred.
   */
  errorDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oidcInvalidRequestExceptionErrorSchema: Schema<OidcInvalidRequestExceptionError> =
  s.object<OidcInvalidRequestExceptionError>(
    {
      error: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonKmsNotFoundExceptionAwsSingleSignOnOperationsApiSchema)),
      errorDescription: s.optional(s.string()),
      _keysMap: {
        errorDescription: "error_description",
      },
    },
    { additionalProperties: s.json() },
  );
