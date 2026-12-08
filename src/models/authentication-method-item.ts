import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationMethodTypeSchema,
  type AuthenticationMethodType,
} from "./authentication-method-type.js";
import { authenticationMethodSchema, type AuthenticationMethod } from "./authentication-method.js";

export type AuthenticationMethodItem = {
  /** The type of authentication that is used by this method. */
  authenticationMethodType?: AuthenticationMethodType;
  /** Exactly one member is set. */
  authenticationMethod?: AuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationMethodItemSchema: Schema<AuthenticationMethodItem> =
  s.object<AuthenticationMethodItem>(
    {
      authenticationMethodType: s.optional(s.lazy(() => authenticationMethodTypeSchema)),
      authenticationMethod: s.optional(s.lazy(() => authenticationMethodSchema)),
      _keysMap: {
        authenticationMethodType: "AuthenticationMethodType",
        authenticationMethod: "AuthenticationMethod",
      },
    },
    { additionalProperties: s.json() },
  );
