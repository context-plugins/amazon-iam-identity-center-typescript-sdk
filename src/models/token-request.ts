import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenRequest = {
  /**
   * The unique identifier string for the client or application. This value comes from the result of
   * the RegisterClient API.
   */
  clientId: string;
  /**
   * A secret string generated for the client. This value should come from the persisted result of
   * the RegisterClient API.
   */
  clientSecret: string;
  /**
   * Supports the following OAuth grant types: Authorization Code, Device Code, and Refresh Token.
   * Specify one of the following values, depending on the grant type that you want: * Authorization
   * Code - authorization_code * Device Code - urn:ietf:params:oauth:grant-type:device_code *
   * Refresh Token - refresh_token
   */
  grantType: string;
  /**
   * Used only when calling this API for the Device Code grant type. This short-lived code is used
   * to identify this authorization request. This comes from the result of the
   * StartDeviceAuthorization API.
   */
  deviceCode?: string;
  /**
   * Used only when calling this API for the Authorization Code grant type. The short-lived code is
   * used to identify this authorization request.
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
   * The list of scopes for which authorization is requested. This parameter has no effect; the
   * access token will always include all scopes configured during client registration.
   */
  scope?: string[];
  /**
   * Used only when calling this API for the Authorization Code grant type. This value specifies the
   * location of the client or application that has registered to receive the authorization code.
   */
  redirectUri?: string;
  /**
   * Used only when calling this API for the Authorization Code grant type. This value is generated
   * by the client and presented to validate the original code challenge value the client passed at
   * authorization time.
   */
  codeVerifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenRequestSchema: Schema<TokenRequest> = s.object<TokenRequest>(
  {
    clientId: s.string(),
    clientSecret: s.string(),
    grantType: s.string(),
    deviceCode: s.optional(s.string()),
    code: s.optional(s.string()),
    refreshToken: s.optional(s.string()),
    scope: s.optional(s.array(s.string())),
    redirectUri: s.optional(s.string()),
    codeVerifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
