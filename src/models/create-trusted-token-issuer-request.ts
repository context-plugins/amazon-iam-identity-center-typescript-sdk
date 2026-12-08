import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  trustedTokenIssuerConfigurationSchema,
  type TrustedTokenIssuerConfiguration,
} from "./trusted-token-issuer-configuration.js";

export type CreateTrustedTokenIssuerRequest = {
  /**
   * Specifies the ARN of the instance of IAM Identity Center to contain the new trusted token
   * issuer configuration.
   */
  instanceArn: string;
  /** Specifies the name of the new trusted token issuer configuration. */
  name: string;
  /** Specifies the type of the new trusted token issuer. @default "OIDC_JWT" */
  trustedTokenIssuerType?: "OIDC_JWT";
  /** Exactly one member is set. */
  trustedTokenIssuerConfiguration: TrustedTokenIssuerConfiguration;
  /**
   * Specifies a unique, case-sensitive ID that you provide to ensure the idempotency of the
   * request. This lets you safely retry the request without accidentally performing the same
   * operation a second time. Passing the same value to a later call to an operation requires that
   * you also pass the same value for all other parameters. We recommend that you use a UUID type of
   * value.. If you don't provide this value, then Amazon Web Services generates a random one for
   * you. If you retry the operation with the same ClientToken, but with different parameters, the
   * retry fails with an IdempotentParameterMismatc
   */
  clientToken?: string;
  /** Specifies tags to be attached to the new trusted token issuer configuration. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustedTokenIssuerRequestSchema: Schema<CreateTrustedTokenIssuerRequest> =
  s.object<CreateTrustedTokenIssuerRequest>(
    {
      instanceArn: s.string(),
      name: s.string(),
      trustedTokenIssuerType: s.defaulted(s.literal("OIDC_JWT"), "OIDC_JWT"),
      trustedTokenIssuerConfiguration: trustedTokenIssuerConfigurationSchema,
      clientToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        instanceArn: "InstanceArn",
        name: "Name",
        trustedTokenIssuerType: "TrustedTokenIssuerType",
        trustedTokenIssuerConfiguration: "TrustedTokenIssuerConfiguration",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
