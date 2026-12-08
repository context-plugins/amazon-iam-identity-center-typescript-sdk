import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of the principal for which you want to retrieve its assignments. */
export const PrincipalTypeListApplicationAssignmentsForPrincipalRequest = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeListApplicationAssignmentsForPrincipalRequest =
  | (typeof PrincipalTypeListApplicationAssignmentsForPrincipalRequest)[keyof typeof PrincipalTypeListApplicationAssignmentsForPrincipalRequest]
  | (string & {});

export const principalTypeListApplicationAssignmentsForPrincipalRequestSchema: EnumSchema<PrincipalTypeListApplicationAssignmentsForPrincipalRequest> =
  s.enumOf<PrincipalTypeListApplicationAssignmentsForPrincipalRequest>(
    PrincipalTypeListApplicationAssignmentsForPrincipalRequest,
  );
