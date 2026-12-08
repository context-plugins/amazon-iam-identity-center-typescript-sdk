import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol that the application provider uses to perform federation. */
export const FederationProtocol = {
  Saml: "SAML",
  Oauth: "OAUTH",
} as const;
export type FederationProtocol = (typeof FederationProtocol)[keyof typeof FederationProtocol] | (string & {});

export const federationProtocolSchema: EnumSchema<FederationProtocol> =
  s.enumOf<FederationProtocol>(FederationProtocol);
