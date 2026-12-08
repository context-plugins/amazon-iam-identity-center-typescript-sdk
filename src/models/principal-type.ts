import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the principal assigned to the application. */
export const PrincipalType = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType] | (string & {});

export const principalTypeSchema: EnumSchema<PrincipalType> = s.enumOf<PrincipalType>(PrincipalType);
