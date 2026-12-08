import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTrustedTokenIssuerRequest = {
  /** Specifies the ARN of the trusted token issuer configuration that you want details about. */
  trustedTokenIssuerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustedTokenIssuerRequestSchema: Schema<DescribeTrustedTokenIssuerRequest> =
  s.object<DescribeTrustedTokenIssuerRequest>(
    {
      trustedTokenIssuerArn: s.string(),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
      },
    },
    { additionalProperties: s.json() },
  );
