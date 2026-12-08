import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationCodeGrantSchema, type AuthorizationCodeGrant } from "./authorization-code-grant.js";
import { jwtBearerGrantSchema, type JwtBearerGrant } from "./jwt-bearer-grant.js";

/** Exactly one member is set. */
export type Grant = {
  authorizationCode?: AuthorizationCodeGrant;
  jwtBearer?: JwtBearerGrant;
  refreshToken?: Record<string, unknown>;
  tokenExchange?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantSchema: Schema<Grant> = s.object<Grant>(
  {
    authorizationCode: s.optional(s.lazy(() => authorizationCodeGrantSchema)),
    jwtBearer: s.optional(s.lazy(() => jwtBearerGrantSchema)),
    refreshToken: s.optional(s.record(s.string(), s.unknown())),
    tokenExchange: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      authorizationCode: "AuthorizationCode",
      jwtBearer: "JwtBearer",
      refreshToken: "RefreshToken",
      tokenExchange: "TokenExchange",
    },
  },
  { additionalProperties: s.json() },
);
