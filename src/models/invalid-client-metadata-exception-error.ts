import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidClientMetadataExceptionError = {
  /** Single error code. For this exception the value will be invalid_client_metadata. */
  error?: string;
  /**
   * Human-readable text providing additional information, used to assist the client developer in
   * understanding the error that occurred.
   */
  errorDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidClientMetadataExceptionErrorSchema: Schema<InvalidClientMetadataExceptionError> =
  s.object<InvalidClientMetadataExceptionError>(
    {
      error: s.optional(s.string()),
      errorDescription: s.optional(s.string()),
      _keysMap: {
        errorDescription: "error_description",
      },
    },
    { additionalProperties: s.json() },
  );
