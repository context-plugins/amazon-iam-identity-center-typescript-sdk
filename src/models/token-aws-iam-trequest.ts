import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenAwsIamTRequest = {
  /**
   * The unique identifier string for the client or application. This value is an application ARN
   * that has OAuth grants configured.
   */
  clientId: string;
  /**
   * Supports the following OAuth grant types: Authorization Code, Refresh Token, JWT Bearer, and
   * Token Exchange. Specify one of the following values, depending on the grant type that you want:
   * * Authorization Code - authorization_code * Refresh Token - refresh_token * JWT Bearer -
   * urn:ietf:params:oauth:grant-type:jwt-bearer * Token Exchange -
   * urn:ietf:params:oauth:grant-type:token-exchange
   */
  grantType: string;
  /**
   * Used only when calling this API for the Authorization Code grant type. This short-lived code is
   * used to identify this authorization request. The code is obtained through a redirect from IAM
   * Identity Center to a redirect URI persisted in the Authorization Code GrantOptions for the
   * application.
   */
  code?: string;
  /**
   * Used only when calling this API for the Refresh Token grant type. This token is used to refresh
   * short-lived tokens, such as the access token, that might expire. For more information about the
   * features and limitations of the current IAM Identity Center OIDC implementation, see
   * Considerations for Using this Guide in the IAM Identity Center OIDC API Reference.
   */
  refreshToken?: string;
  /**
   * Used only when calling this API for the JWT Bearer grant type. This value specifies the JSON
   * Web Token (JWT) issued by a trusted token issuer. To authorize a trusted token issuer,
   * configure the JWT Bearer GrantOptions for the application.
   */
  assertion?: string;
  /**
   * The list of scopes for which authorization is requested. The access token that is issued is
   * limited to the scopes that are granted. If the value is not specified, IAM Identity Center
   * authorizes all scopes configured for the application, including the following default scopes:
   * openid, aws, sts:identity_context.
   */
  scope?: string[];
  /**
   * Used only when calling this API for the Authorization Code grant type. This value specifies the
   * location of the client or application that has registered to receive the authorization code.
   */
  redirectUri?: string;
  /**
   * Used only when calling this API for the Token Exchange grant type. This value specifies the
   * subject of the exchange. The value of the subject token must be an access token issued by IAM
   * Identity Center to a different client or application. The access token must have authorized
   * scopes that indicate the requested application as a target audience.
   */
  subjectToken?: string;
  /**
   * Used only when calling this API for the Token Exchange grant type. This value specifies the
   * type of token that is passed as the subject of the exchange. The following value is supported:
   * * Access Token - urn:ietf:params:oauth:token-type:access_token
   */
  subjectTokenType?: string;
  /**
   * Used only when calling this API for the Token Exchange grant type. This value specifies the
   * type of token that the requester can receive. The following values are supported: * Access
   * Token - urn:ietf:params:oauth:token-type:access_token * Refresh Token -
   * urn:ietf:params:oauth:token-type:refresh_token
   */
  requestedTokenType?: string;
  /**
   * Used only when calling this API for the Authorization Code grant type. This value is generated
   * by the client and presented to validate the original code challenge value the client passed at
   * authorization time.
   */
  codeVerifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenAwsIamTRequestSchema: Schema<TokenAwsIamTRequest> = s.object<TokenAwsIamTRequest>(
  {
    clientId: s.string(),
    grantType: s.string(),
    code: s.optional(s.string()),
    refreshToken: s.optional(s.string()),
    assertion: s.optional(s.string()),
    scope: s.optional(s.array(s.string())),
    redirectUri: s.optional(s.string()),
    subjectToken: s.optional(s.string()),
    subjectTokenType: s.optional(s.string()),
    requestedTokenType: s.optional(s.string()),
    codeVerifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
