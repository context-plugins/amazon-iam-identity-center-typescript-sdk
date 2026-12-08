import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizedTokenIssuer = {
  /** The ARN of the trusted token issuer. */
  trustedTokenIssuerArn?: string;
  /**
   * An array list of authorized audiences, or applications, that can consume the tokens generated
   * by the associated trusted token issuer.
   */
  authorizedAudiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizedTokenIssuerSchema: Schema<AuthorizedTokenIssuer> = s.object<AuthorizedTokenIssuer>(
  {
    trustedTokenIssuerArn: s.optional(s.string()),
    authorizedAudiences: s.optional(s.array(s.string())),
    _keysMap: {
      trustedTokenIssuerArn: "TrustedTokenIssuerArn",
      authorizedAudiences: "AuthorizedAudiences",
    },
  },
  { additionalProperties: s.json() },
);
