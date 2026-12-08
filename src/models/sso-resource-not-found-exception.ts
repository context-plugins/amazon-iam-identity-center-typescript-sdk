import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonKmsNotFoundExceptionSchema,
  type ReasonKmsNotFoundException,
} from "./reason-kms-not-found-exception.js";

export type SsoResourceNotFoundException = {
  message?: string;
  /** The reason for the resource not found exception. */
  reason?: ReasonKmsNotFoundException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssoResourceNotFoundExceptionSchema: Schema<SsoResourceNotFoundException> =
  s.object<SsoResourceNotFoundException>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonKmsNotFoundExceptionSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
