import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeApplicationAssignment = {
  SwbExternalServiceDescribeApplicationAssignment: "SWBExternalService.DescribeApplicationAssignment",
} as const;
export type XAmzTargetDescribeApplicationAssignment =
  | (typeof XAmzTargetDescribeApplicationAssignment)[keyof typeof XAmzTargetDescribeApplicationAssignment]
  | (string & {});

export const xAmzTargetDescribeApplicationAssignmentSchema: EnumSchema<XAmzTargetDescribeApplicationAssignment> =
  s.enumOf<XAmzTargetDescribeApplicationAssignment>(XAmzTargetDescribeApplicationAssignment);
