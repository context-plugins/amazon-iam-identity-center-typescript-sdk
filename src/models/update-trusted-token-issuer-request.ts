import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trustedTokenIssuerUpdateConfigurationSchema,
  type TrustedTokenIssuerUpdateConfiguration,
} from "./trusted-token-issuer-update-configuration.js";

export type UpdateTrustedTokenIssuerRequest = {
  /** Specifies the ARN of the trusted token issuer configuration that you want to update. */
  trustedTokenIssuerArn: string;
  /** Specifies the updated name to be applied to the trusted token issuer configuration. */
  name?: string;
  /** Exactly one member is set. */
  trustedTokenIssuerConfiguration?: TrustedTokenIssuerUpdateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTrustedTokenIssuerRequestSchema: Schema<UpdateTrustedTokenIssuerRequest> =
  s.object<UpdateTrustedTokenIssuerRequest>(
    {
      trustedTokenIssuerArn: s.string(),
      name: s.optional(s.string()),
      trustedTokenIssuerConfiguration: s.optional(s.lazy(() => trustedTokenIssuerUpdateConfigurationSchema)),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
        name: "Name",
        trustedTokenIssuerConfiguration: "TrustedTokenIssuerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
