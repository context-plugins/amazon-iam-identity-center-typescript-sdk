import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizationCodeGrant = {
  /**
   * A list of URIs that are valid locations to redirect a user's browser after the user is
   * authorized. RedirectUris is required when the grant type is authorization_code.
   */
  redirectUris?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationCodeGrantSchema: Schema<AuthorizationCodeGrant> = s.object<AuthorizationCodeGrant>(
  {
    redirectUris: s.optional(s.array(s.string())),
    _keysMap: {
      redirectUris: "RedirectUris",
    },
  },
  { additionalProperties: s.json() },
);
