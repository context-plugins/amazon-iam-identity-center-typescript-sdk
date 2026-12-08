import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApplicationAssignment = {
  SwbExternalServiceDeleteApplicationAssignment: "SWBExternalService.DeleteApplicationAssignment",
} as const;
export type XAmzTargetDeleteApplicationAssignment =
  | (typeof XAmzTargetDeleteApplicationAssignment)[keyof typeof XAmzTargetDeleteApplicationAssignment]
  | (string & {});

export const xAmzTargetDeleteApplicationAssignmentSchema: EnumSchema<XAmzTargetDeleteApplicationAssignment> =
  s.enumOf<XAmzTargetDeleteApplicationAssignment>(XAmzTargetDeleteApplicationAssignment);
