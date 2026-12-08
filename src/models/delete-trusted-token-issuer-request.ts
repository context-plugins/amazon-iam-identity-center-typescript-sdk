import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrustedTokenIssuerRequest = {
  /** Specifies the ARN of the trusted token issuer configuration to delete. */
  trustedTokenIssuerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrustedTokenIssuerRequestSchema: Schema<DeleteTrustedTokenIssuerRequest> =
  s.object<DeleteTrustedTokenIssuerRequest>(
    {
      trustedTokenIssuerArn: s.string(),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
      },
    },
    { additionalProperties: s.json() },
  );
