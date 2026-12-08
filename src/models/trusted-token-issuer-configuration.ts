import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oidcJwtConfigurationSchema, type OidcJwtConfiguration } from "./oidc-jwt-configuration.js";

/** Exactly one member is set. */
export type TrustedTokenIssuerConfiguration = {
  oidcJwtConfiguration?: OidcJwtConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustedTokenIssuerConfigurationSchema: Schema<TrustedTokenIssuerConfiguration> =
  s.object<TrustedTokenIssuerConfiguration>(
    {
      oidcJwtConfiguration: s.optional(s.lazy(() => oidcJwtConfigurationSchema)),
      _keysMap: {
        oidcJwtConfiguration: "OidcJwtConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
