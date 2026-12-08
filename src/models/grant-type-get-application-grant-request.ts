import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of grant. */
export const GrantTypeGetApplicationGrantRequest = {
  AuthorizationCode: "authorization_code",
  RefreshToken: "refresh_token",
  UrnIetfParamsOauthGrantTypeJwtBearer: "urn:ietf:params:oauth:grant-type:jwt-bearer",
  UrnIetfParamsOauthGrantTypeTokenExchange: "urn:ietf:params:oauth:grant-type:token-exchange",
} as const;
export type GrantTypeGetApplicationGrantRequest =
  | (typeof GrantTypeGetApplicationGrantRequest)[keyof typeof GrantTypeGetApplicationGrantRequest]
  | (string & {});

export const grantTypeGetApplicationGrantRequestSchema: EnumSchema<GrantTypeGetApplicationGrantRequest> =
  s.enumOf<GrantTypeGetApplicationGrantRequest>(GrantTypeGetApplicationGrantRequest);
