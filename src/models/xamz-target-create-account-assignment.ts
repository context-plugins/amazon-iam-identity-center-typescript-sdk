import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateAccountAssignment = {
  SwbExternalServiceCreateAccountAssignment: "SWBExternalService.CreateAccountAssignment",
} as const;
export type XAmzTargetCreateAccountAssignment =
  | (typeof XAmzTargetCreateAccountAssignment)[keyof typeof XAmzTargetCreateAccountAssignment]
  | (string & {});

export const xAmzTargetCreateAccountAssignmentSchema: EnumSchema<XAmzTargetCreateAccountAssignment> =
  s.enumOf<XAmzTargetCreateAccountAssignment>(XAmzTargetCreateAccountAssignment);
