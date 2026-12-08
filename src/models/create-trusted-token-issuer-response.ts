import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTrustedTokenIssuerResponse = {
  /** The ARN of the new trusted token issuer configuration. */
  trustedTokenIssuerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustedTokenIssuerResponseSchema: Schema<CreateTrustedTokenIssuerResponse> =
  s.object<CreateTrustedTokenIssuerResponse>(
    {
      trustedTokenIssuerArn: s.optional(s.string()),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
      },
    },
    { additionalProperties: s.json() },
  );
