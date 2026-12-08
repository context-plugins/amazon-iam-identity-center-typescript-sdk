import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authentication that is used by this method. */
export const AuthenticationMethodType = {
  Iam: "IAM",
} as const;
export type AuthenticationMethodType =
  | (typeof AuthenticationMethodType)[keyof typeof AuthenticationMethodType]
  | (string & {});

export const authenticationMethodTypeSchema: EnumSchema<AuthenticationMethodType> =
  s.enumOf<AuthenticationMethodType>(AuthenticationMethodType);
