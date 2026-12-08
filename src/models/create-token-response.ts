import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTokenResponse = {
  /** A bearer token to access Amazon Web Services accounts and applications assigned to a user. */
  accessToken?: string;
  /**
   * Used to notify the client that the returned token is an access token. The supported token type
   * is Bearer.
   */
  tokenType?: string;
  /** Indicates the time in seconds when an access token will expire. */
  expiresIn?: number;
  /**
   * A token that, if present, can be used to refresh a previously issued access token that might
   * have expired. For more information about the features and limitations of the current IAM
   * Identity Center OIDC implementation, see Considerations for Using this Guide in the IAM
   * Identity Center OIDC API Reference.
   */
  refreshToken?: string;
  /**
   * The idToken is not implemented or supported. For more information about the features and
   * limitations of the current IAM Identity Center OIDC implementation, see Considerations for
   * Using this Guide in the IAM Identity Center OIDC API Reference. A JSON Web Token (JWT) that
   * identifies who is associated with the issued access token.
   */
  idToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTokenResponseSchema: Schema<CreateTokenResponse> = s.object<CreateTokenResponse>(
  {
    accessToken: s.optional(s.string()),
    tokenType: s.optional(s.string()),
    expiresIn: s.optional(s.int()),
    refreshToken: s.optional(s.string()),
    idToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
