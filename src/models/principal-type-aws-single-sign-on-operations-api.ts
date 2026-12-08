import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the principal. */
export const PrincipalTypeAwsSingleSignOnOperationsApi = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeAwsSingleSignOnOperationsApi =
  | (typeof PrincipalTypeAwsSingleSignOnOperationsApi)[keyof typeof PrincipalTypeAwsSingleSignOnOperationsApi]
  | (string & {});

export const principalTypeAwsSingleSignOnOperationsApiSchema: EnumSchema<PrincipalTypeAwsSingleSignOnOperationsApi> =
  s.enumOf<PrincipalTypeAwsSingleSignOnOperationsApi>(PrincipalTypeAwsSingleSignOnOperationsApi);
