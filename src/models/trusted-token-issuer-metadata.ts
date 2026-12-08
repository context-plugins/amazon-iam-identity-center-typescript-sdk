import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trustedTokenIssuerTypeTrustedTokenIssuerMetadataSchema,
  type TrustedTokenIssuerTypeTrustedTokenIssuerMetadata,
} from "./trusted-token-issuer-type-trusted-token-issuer-metadata.js";

export type TrustedTokenIssuerMetadata = {
  /** The ARN of the trusted token issuer configuration in the instance of IAM Identity Center. */
  trustedTokenIssuerArn?: string;
  /** The name of the trusted token issuer configuration in the instance of IAM Identity Center. */
  name?: string;
  /** The type of trusted token issuer. */
  trustedTokenIssuerType?: TrustedTokenIssuerTypeTrustedTokenIssuerMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustedTokenIssuerMetadataSchema: Schema<TrustedTokenIssuerMetadata> =
  s.object<TrustedTokenIssuerMetadata>(
    {
      trustedTokenIssuerArn: s.optional(s.string()),
      name: s.optional(s.string()),
      trustedTokenIssuerType: s.optional(
        s.lazy(() => trustedTokenIssuerTypeTrustedTokenIssuerMetadataSchema),
      ),
      _keysMap: {
        trustedTokenIssuerArn: "TrustedTokenIssuerArn",
        name: "Name",
        trustedTokenIssuerType: "TrustedTokenIssuerType",
      },
    },
    { additionalProperties: s.json() },
  );
