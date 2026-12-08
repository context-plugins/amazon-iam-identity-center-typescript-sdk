import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that the trusted token issuer can use to retrieve the JSON Web Key Set used to verify
 * a JWT.
 */
export const JwksRetrievalOption = {
  OpenIdDiscovery: "OPEN_ID_DISCOVERY",
} as const;
export type JwksRetrievalOption =
  | (typeof JwksRetrievalOption)[keyof typeof JwksRetrievalOption]
  | (string & {});

export const jwksRetrievalOptionSchema: EnumSchema<JwksRetrievalOption> =
  s.enumOf<JwksRetrievalOption>(JwksRetrievalOption);
