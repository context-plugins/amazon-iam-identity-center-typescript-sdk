import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of trusted token issuer. */
export const TrustedTokenIssuerTypeTrustedTokenIssuerMetadata = {
  OidcJwt: "OIDC_JWT",
} as const;
export type TrustedTokenIssuerTypeTrustedTokenIssuerMetadata =
  | (typeof TrustedTokenIssuerTypeTrustedTokenIssuerMetadata)[keyof typeof TrustedTokenIssuerTypeTrustedTokenIssuerMetadata]
  | (string & {});

export const trustedTokenIssuerTypeTrustedTokenIssuerMetadataSchema: EnumSchema<TrustedTokenIssuerTypeTrustedTokenIssuerMetadata> =
  s.enumOf<TrustedTokenIssuerTypeTrustedTokenIssuerMetadata>(
    TrustedTokenIssuerTypeTrustedTokenIssuerMetadata,
  );
