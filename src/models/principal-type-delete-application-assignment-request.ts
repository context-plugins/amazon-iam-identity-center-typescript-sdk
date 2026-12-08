import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity type for which the assignment will be deleted. */
export const PrincipalTypeDeleteApplicationAssignmentRequest = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeDeleteApplicationAssignmentRequest =
  | (typeof PrincipalTypeDeleteApplicationAssignmentRequest)[keyof typeof PrincipalTypeDeleteApplicationAssignmentRequest]
  | (string & {});

export const principalTypeDeleteApplicationAssignmentRequestSchema: EnumSchema<PrincipalTypeDeleteApplicationAssignmentRequest> =
  s.enumOf<PrincipalTypeDeleteApplicationAssignmentRequest>(PrincipalTypeDeleteApplicationAssignmentRequest);
