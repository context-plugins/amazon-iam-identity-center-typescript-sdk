import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OidcJwtConfiguration = {
  /**
   * The URL that IAM Identity Center uses for OpenID Discovery. OpenID Discovery is used to obtain
   * the information required to verify the tokens that the trusted token issuer generates.
   */
  issuerUrl: string;
  /**
   * The path of the source attribute in the JWT from the trusted token issuer. The attribute mapped
   * by this JMESPath expression is compared against the attribute mapped by
   * IdentityStoreAttributePath when a trusted token issuer token is exchanged for an IAM Identity
   * Center token.
   */
  claimAttributePath: string;
  /**
   * The path of the destination attribute in a JWT from IAM Identity Center. The attribute mapped
   * by this JMESPath expression is compared against the attribute mapped by ClaimAttributePath when
   * a trusted token issuer token is exchanged for an IAM Identity Center token.
   */
  identityStoreAttributePath: string;
  /**
   * The method that the trusted token issuer can use to retrieve the JSON Web Key Set used to
   * verify a JWT.
   *
   * @default "OPEN_ID_DISCOVERY"
   */
  jwksRetrievalOption?: "OPEN_ID_DISCOVERY";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oidcJwtConfigurationSchema: Schema<OidcJwtConfiguration> = s.object<OidcJwtConfiguration>(
  {
    issuerUrl: s.string(),
    claimAttributePath: s.string(),
    identityStoreAttributePath: s.string(),
    jwksRetrievalOption: s.defaulted(s.literal("OPEN_ID_DISCOVERY"), "OPEN_ID_DISCOVERY"),
    _keysMap: {
      issuerUrl: "IssuerUrl",
      claimAttributePath: "ClaimAttributePath",
      identityStoreAttributePath: "IdentityStoreAttributePath",
      jwksRetrievalOption: "JwksRetrievalOption",
    },
  },
  { additionalProperties: s.json() },
);
