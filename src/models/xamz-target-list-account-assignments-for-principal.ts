import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountAssignmentsForPrincipal = {
  SwbExternalServiceListAccountAssignmentsForPrincipal:
    "SWBExternalService.ListAccountAssignmentsForPrincipal",
} as const;
export type XAmzTargetListAccountAssignmentsForPrincipal =
  | (typeof XAmzTargetListAccountAssignmentsForPrincipal)[keyof typeof XAmzTargetListAccountAssignmentsForPrincipal]
  | (string & {});

export const xAmzTargetListAccountAssignmentsForPrincipalSchema: EnumSchema<XAmzTargetListAccountAssignmentsForPrincipal> =
  s.enumOf<XAmzTargetListAccountAssignmentsForPrincipal>(XAmzTargetListAccountAssignmentsForPrincipal);
