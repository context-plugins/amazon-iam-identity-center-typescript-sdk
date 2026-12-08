import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizedTokenIssuerSchema, type AuthorizedTokenIssuer } from "./authorized-token-issuer.js";

export type JwtBearerGrant = {
  /**
   * A list of allowed token issuers trusted by the Identity Center instances for this application.
   * AuthorizedTokenIssuers is required when the grant type is JwtBearerGrant.
   */
  authorizedTokenIssuers?: AuthorizedTokenIssuer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtBearerGrantSchema: Schema<JwtBearerGrant> = s.object<JwtBearerGrant>(
  {
    authorizedTokenIssuers: s.optional(s.array(s.lazy(() => authorizedTokenIssuerSchema))),
    _keysMap: {
      authorizedTokenIssuers: "AuthorizedTokenIssuers",
    },
  },
  { additionalProperties: s.json() },
);
