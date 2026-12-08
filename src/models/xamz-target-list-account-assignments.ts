import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountAssignments = {
  SwbExternalServiceListAccountAssignments: "SWBExternalService.ListAccountAssignments",
} as const;
export type XAmzTargetListAccountAssignments =
  | (typeof XAmzTargetListAccountAssignments)[keyof typeof XAmzTargetListAccountAssignments]
  | (string & {});

export const xAmzTargetListAccountAssignmentsSchema: EnumSchema<XAmzTargetListAccountAssignments> =
  s.enumOf<XAmzTargetListAccountAssignments>(XAmzTargetListAccountAssignments);
