import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the trusted token issuer. */
export const TrustedTokenIssuerType = {
  OidcJwt: "OIDC_JWT",
} as const;
export type TrustedTokenIssuerType =
  | (typeof TrustedTokenIssuerType)[keyof typeof TrustedTokenIssuerType]
  | (string & {});

export const trustedTokenIssuerTypeSchema: EnumSchema<TrustedTokenIssuerType> =
  s.enumOf<TrustedTokenIssuerType>(TrustedTokenIssuerType);
