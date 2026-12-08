import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationAssignments = {
  SwbExternalServiceListApplicationAssignments: "SWBExternalService.ListApplicationAssignments",
} as const;
export type XAmzTargetListApplicationAssignments =
  | (typeof XAmzTargetListApplicationAssignments)[keyof typeof XAmzTargetListApplicationAssignments]
  | (string & {});

export const xAmzTargetListApplicationAssignmentsSchema: EnumSchema<XAmzTargetListApplicationAssignments> =
  s.enumOf<XAmzTargetListApplicationAssignments>(XAmzTargetListApplicationAssignments);
