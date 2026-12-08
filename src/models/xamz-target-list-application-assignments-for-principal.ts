import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationAssignmentsForPrincipal = {
  SwbExternalServiceListApplicationAssignmentsForPrincipal:
    "SWBExternalService.ListApplicationAssignmentsForPrincipal",
} as const;
export type XAmzTargetListApplicationAssignmentsForPrincipal =
  | (typeof XAmzTargetListApplicationAssignmentsForPrincipal)[keyof typeof XAmzTargetListApplicationAssignmentsForPrincipal]
  | (string & {});

export const xAmzTargetListApplicationAssignmentsForPrincipalSchema: EnumSchema<XAmzTargetListApplicationAssignmentsForPrincipal> =
  s.enumOf<XAmzTargetListApplicationAssignmentsForPrincipal>(
    XAmzTargetListApplicationAssignmentsForPrincipal,
  );
