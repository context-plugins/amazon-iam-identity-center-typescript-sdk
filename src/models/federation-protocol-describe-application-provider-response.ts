import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used to federate to the application provider. */
export const FederationProtocolDescribeApplicationProviderResponse = {
  Saml: "SAML",
  Oauth: "OAUTH",
} as const;
export type FederationProtocolDescribeApplicationProviderResponse =
  | (typeof FederationProtocolDescribeApplicationProviderResponse)[keyof typeof FederationProtocolDescribeApplicationProviderResponse]
  | (string & {});

export const federationProtocolDescribeApplicationProviderResponseSchema: EnumSchema<FederationProtocolDescribeApplicationProviderResponse> =
  s.enumOf<FederationProtocolDescribeApplicationProviderResponse>(
    FederationProtocolDescribeApplicationProviderResponse,
  );
