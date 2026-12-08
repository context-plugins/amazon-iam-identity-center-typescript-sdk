import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamAuthenticationMethodSchema, type IamAuthenticationMethod } from "./iam-authentication-method.js";

/** Exactly one member is set. */
export type AuthenticationMethod = {
  iam?: IamAuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationMethodSchema: Schema<AuthenticationMethod> = s.object<AuthenticationMethod>(
  {
    iam: s.optional(s.lazy(() => iamAuthenticationMethodSchema)),
    _keysMap: {
      iam: "Iam",
    },
  },
  { additionalProperties: s.json() },
);
