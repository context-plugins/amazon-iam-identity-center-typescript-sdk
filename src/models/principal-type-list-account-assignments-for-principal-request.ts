import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of the principal. */
export const PrincipalTypeListAccountAssignmentsForPrincipalRequest = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeListAccountAssignmentsForPrincipalRequest =
  | (typeof PrincipalTypeListAccountAssignmentsForPrincipalRequest)[keyof typeof PrincipalTypeListAccountAssignmentsForPrincipalRequest]
  | (string & {});

export const principalTypeListAccountAssignmentsForPrincipalRequestSchema: EnumSchema<PrincipalTypeListAccountAssignmentsForPrincipalRequest> =
  s.enumOf<PrincipalTypeListAccountAssignmentsForPrincipalRequest>(
    PrincipalTypeListAccountAssignmentsForPrincipalRequest,
  );
