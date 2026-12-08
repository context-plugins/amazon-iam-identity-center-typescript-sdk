import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trustedTokenIssuerConfigurationSchema,
  type TrustedTokenIssuerConfiguration,
} from "./trusted-token-issuer-configuration.js";
import { trustedTokenIssuerTypeSchema, type TrustedTokenIssuerType } from "./trusted-token-issuer-type.js";

export type DescribeTrustedTokenIssuerResponse = {
  /** The ARN of the trusted token issuer configuration. */
  trustedTokenIssuerArn?: string;
  /** The name of the trusted token issuer configuration. */
  name?: string;
  /** The type of the trusted token issuer. */
  trustedTokenIssuerType?: TrustedTokenIssuerType;
  /** Exactly one member is set. */
  trustedTokenIssuerConfiguration?: TrustedTokenIssuerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustedTokenIssuerResponseSchema: Schema<DescribeTrustedTokenIssuerResponse> =
  s.object<DescribeTrustedTokenIssuerResponse>(
    {
      trustedTokenIssuerArn: s.optional(s.string()),
      name: s.optional(s.string()),
      trustedTokenIssuerType: s.optional(s.lazy(() => trustedTokenIssuerTypeSchema)),
      trustedTokenIssuerConfiguration: s.optional(s.lazy(() => trustedTokenIssuerConfigurationSchema)),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
        name: "Name",
        trustedTokenIssuerType: "TrustedTokenIssuerType",
        trustedTokenIssuerConfiguration: "TrustedTokenIssuerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
