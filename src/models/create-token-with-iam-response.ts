import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsAdditionalDetailsSchema, type AwsAdditionalDetails } from "./aws-additional-details.js";

export type CreateTokenWithIamResponse = {
  /** A bearer token to access Amazon Web Services accounts and applications assigned to a user. */
  accessToken?: string;
  /**
   * Used to notify the requester that the returned token is an access token. The supported token
   * type is Bearer.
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
  /** A JSON Web Token (JWT) that identifies the user associated with the issued access token. */
  idToken?: string;
  /**
   * Indicates the type of tokens that are issued by IAM Identity Center. The following values are
   * supported: * Access Token - urn:ietf:params:oauth:token-type:access_token * Refresh Token -
   * urn:ietf:params:oauth:token-type:refresh_token
   */
  issuedTokenType?: string;
  /**
   * The list of scopes for which authorization is granted. The access token that is issued is
   * limited to the scopes that are granted.
   */
  scope?: string[];
  awsAdditionalDetails?: AwsAdditionalDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTokenWithIamResponseSchema: Schema<CreateTokenWithIamResponse> =
  s.object<CreateTokenWithIamResponse>(
    {
      accessToken: s.optional(s.string()),
      tokenType: s.optional(s.string()),
      expiresIn: s.optional(s.int()),
      refreshToken: s.optional(s.string()),
      idToken: s.optional(s.string()),
      issuedTokenType: s.optional(s.string()),
      scope: s.optional(s.array(s.string())),
      awsAdditionalDetails: s.optional(s.lazy(() => awsAdditionalDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
