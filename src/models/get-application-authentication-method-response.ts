import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationMethodSchema, type AuthenticationMethod } from "./authentication-method.js";

export type GetApplicationAuthenticationMethodResponse = {
  /** Exactly one member is set. */
  authenticationMethod?: AuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAuthenticationMethodResponseSchema: Schema<GetApplicationAuthenticationMethodResponse> =
  s.object<GetApplicationAuthenticationMethodResponse>(
    {
      authenticationMethod: s.optional(s.lazy(() => authenticationMethodSchema)),
      _keysMap: {
        authenticationMethod: "AuthenticationMethod",
      },
    },
    { additionalProperties: s.json() },
  );
