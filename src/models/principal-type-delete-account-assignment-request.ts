import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity type for which the assignment will be deleted. */
export const PrincipalTypeDeleteAccountAssignmentRequest = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeDeleteAccountAssignmentRequest =
  | (typeof PrincipalTypeDeleteAccountAssignmentRequest)[keyof typeof PrincipalTypeDeleteAccountAssignmentRequest]
  | (string & {});

export const principalTypeDeleteAccountAssignmentRequestSchema: EnumSchema<PrincipalTypeDeleteAccountAssignmentRequest> =
  s.enumOf<PrincipalTypeDeleteAccountAssignmentRequest>(PrincipalTypeDeleteAccountAssignmentRequest);
