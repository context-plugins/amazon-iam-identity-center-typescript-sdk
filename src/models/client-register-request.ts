import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientRegisterRequest = {
  /** The friendly name of the client. */
  clientName: string;
  /**
   * The type of client. The service supports only public as a client type. Anything other than
   * public will be rejected by the service.
   */
  clientType: string;
  /**
   * The list of scopes that are defined by the client. Upon authorization, this list is used to
   * restrict permissions when granting an access token.
   */
  scopes?: string[];
  /**
   * The list of redirect URI that are defined by the client. At completion of authorization, this
   * list is used to restrict what locations the user agent can be redirected back to.
   */
  redirectUris?: string[];
  /**
   * The list of OAuth 2.0 grant types that are defined by the client. This list is used to restrict
   * the token granting flows available to the client. Supports the following OAuth 2.0 grant types:
   * Authorization Code, Device Code, and Refresh Token. * Authorization Code - authorization_code *
   * Device Code - urn:ietf:params:oauth:grant-type:device_code * Refresh Token - refresh_token
   */
  grantTypes?: string[];
  /**
   * The IAM Identity Center Issuer URL associated with an instance of IAM Identity Center. This
   * value is needed for user access to resources through the client.
   */
  issuerUrl?: string;
  /**
   * This IAM Identity Center application ARN is used to define administrator-managed configuration
   * for public client access to resources. At authorization, the scopes, grants, and redirect URI
   * available to this client will be restricted by this application resource.
   */
  entitledApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientRegisterRequestSchema: Schema<ClientRegisterRequest> = s.object<ClientRegisterRequest>(
  {
    clientName: s.string(),
    clientType: s.string(),
    scopes: s.optional(s.array(s.string())),
    redirectUris: s.optional(s.array(s.string())),
    grantTypes: s.optional(s.array(s.string())),
    issuerUrl: s.optional(s.string()),
    entitledApplicationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
