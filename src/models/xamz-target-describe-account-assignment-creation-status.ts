import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAccountAssignmentCreationStatus = {
  SwbExternalServiceDescribeAccountAssignmentCreationStatus:
    "SWBExternalService.DescribeAccountAssignmentCreationStatus",
} as const;
export type XAmzTargetDescribeAccountAssignmentCreationStatus =
  | (typeof XAmzTargetDescribeAccountAssignmentCreationStatus)[keyof typeof XAmzTargetDescribeAccountAssignmentCreationStatus]
  | (string & {});

export const xAmzTargetDescribeAccountAssignmentCreationStatusSchema: EnumSchema<XAmzTargetDescribeAccountAssignmentCreationStatus> =
  s.enumOf<XAmzTargetDescribeAccountAssignmentCreationStatus>(
    XAmzTargetDescribeAccountAssignmentCreationStatus,
  );
