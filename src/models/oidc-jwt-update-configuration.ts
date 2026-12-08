import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jwksRetrievalOptionSchema, type JwksRetrievalOption } from "./jwks-retrieval-option.js";

export type OidcJwtUpdateConfiguration = {
  /**
   * The path of the source attribute in the JWT from the trusted token issuer. The attribute mapped
   * by this JMESPath expression is compared against the attribute mapped by
   * IdentityStoreAttributePath when a trusted token issuer token is exchanged for an IAM Identity
   * Center token.
   */
  claimAttributePath?: string;
  /**
   * The path of the destination attribute in a JWT from IAM Identity Center. The attribute mapped
   * by this JMESPath expression is compared against the attribute mapped by ClaimAttributePath when
   * a trusted token issuer token is exchanged for an IAM Identity Center token.
   */
  identityStoreAttributePath?: string;
  /**
   * The method that the trusted token issuer can use to retrieve the JSON Web Key Set used to
   * verify a JWT.
   */
  jwksRetrievalOption?: JwksRetrievalOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oidcJwtUpdateConfigurationSchema: Schema<OidcJwtUpdateConfiguration> =
  s.object<OidcJwtUpdateConfiguration>(
    {
      claimAttributePath: s.optional(s.string()),
      identityStoreAttributePath: s.optional(s.string()),
      jwksRetrievalOption: s.optional(s.lazy(() => jwksRetrievalOptionSchema)),
      _keysMap: {
        claimAttributePath: "ClaimAttributePath",
        identityStoreAttributePath: "IdentityStoreAttributePath",
        jwksRetrievalOption: "JwksRetrievalOption",
      },
    },
    { additionalProperties: s.json() },
  );
