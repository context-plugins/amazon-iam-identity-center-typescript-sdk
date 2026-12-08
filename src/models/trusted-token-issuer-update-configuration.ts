import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oidcJwtUpdateConfigurationSchema,
  type OidcJwtUpdateConfiguration,
} from "./oidc-jwt-update-configuration.js";

/** Exactly one member is set. */
export type TrustedTokenIssuerUpdateConfiguration = {
  oidcJwtConfiguration?: OidcJwtUpdateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustedTokenIssuerUpdateConfigurationSchema: Schema<TrustedTokenIssuerUpdateConfiguration> =
  s.object<TrustedTokenIssuerUpdateConfiguration>(
    {
      oidcJwtConfiguration: s.optional(s.lazy(() => oidcJwtUpdateConfigurationSchema)),
      _keysMap: {
        oidcJwtConfiguration: "OidcJwtConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
