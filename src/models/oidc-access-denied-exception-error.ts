import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonVariantXztcaqSchema, type ReasonVariantXztcaq } from "./reason-variant-xztcaq.js";

export type OidcAccessDeniedExceptionError = {
  /** Single error code. For this exception the value will be access_denied. */
  error?: string;
  /** A string that uniquely identifies a reason for the error. */
  reason?: ReasonVariantXztcaq;
  /**
   * Human-readable text providing additional information, used to assist the client developer in
   * understanding the error that occurred.
   */
  errorDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oidcAccessDeniedExceptionErrorSchema: Schema<OidcAccessDeniedExceptionError> =
  s.object<OidcAccessDeniedExceptionError>(
    {
      error: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonVariantXztcaqSchema)),
      errorDescription: s.optional(s.string()),
      _keysMap: {
        errorDescription: "error_description",
      },
    },
    { additionalProperties: s.json() },
  );
