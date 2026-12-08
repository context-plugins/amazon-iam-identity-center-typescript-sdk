import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the selected grant. */
export const GrantTypeGrantItem = {
  AuthorizationCode: "authorization_code",
  RefreshToken: "refresh_token",
  UrnIetfParamsOauthGrantTypeJwtBearer: "urn:ietf:params:oauth:grant-type:jwt-bearer",
  UrnIetfParamsOauthGrantTypeTokenExchange: "urn:ietf:params:oauth:grant-type:token-exchange",
} as const;
export type GrantTypeGrantItem = (typeof GrantTypeGrantItem)[keyof typeof GrantTypeGrantItem] | (string & {});

export const grantTypeGrantItemSchema: EnumSchema<GrantTypeGrantItem> =
  s.enumOf<GrantTypeGrantItem>(GrantTypeGrantItem);
