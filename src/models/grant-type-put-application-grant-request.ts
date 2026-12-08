import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of grant to update. */
export const GrantTypePutApplicationGrantRequest = {
  AuthorizationCode: "authorization_code",
  RefreshToken: "refresh_token",
  UrnIetfParamsOauthGrantTypeJwtBearer: "urn:ietf:params:oauth:grant-type:jwt-bearer",
  UrnIetfParamsOauthGrantTypeTokenExchange: "urn:ietf:params:oauth:grant-type:token-exchange",
} as const;
export type GrantTypePutApplicationGrantRequest =
  | (typeof GrantTypePutApplicationGrantRequest)[keyof typeof GrantTypePutApplicationGrantRequest]
  | (string & {});

export const grantTypePutApplicationGrantRequestSchema: EnumSchema<GrantTypePutApplicationGrantRequest> =
  s.enumOf<GrantTypePutApplicationGrantRequest>(GrantTypePutApplicationGrantRequest);
