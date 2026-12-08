import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAccountAssignment = {
  SwbExternalServiceDeleteAccountAssignment: "SWBExternalService.DeleteAccountAssignment",
} as const;
export type XAmzTargetDeleteAccountAssignment =
  | (typeof XAmzTargetDeleteAccountAssignment)[keyof typeof XAmzTargetDeleteAccountAssignment]
  | (string & {});

export const xAmzTargetDeleteAccountAssignmentSchema: EnumSchema<XAmzTargetDeleteAccountAssignment> =
  s.enumOf<XAmzTargetDeleteAccountAssignment>(XAmzTargetDeleteAccountAssignment);
