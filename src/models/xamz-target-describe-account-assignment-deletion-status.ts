import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAccountAssignmentDeletionStatus = {
  SwbExternalServiceDescribeAccountAssignmentDeletionStatus:
    "SWBExternalService.DescribeAccountAssignmentDeletionStatus",
} as const;
export type XAmzTargetDescribeAccountAssignmentDeletionStatus =
  | (typeof XAmzTargetDescribeAccountAssignmentDeletionStatus)[keyof typeof XAmzTargetDescribeAccountAssignmentDeletionStatus]
  | (string & {});

export const xAmzTargetDescribeAccountAssignmentDeletionStatusSchema: EnumSchema<XAmzTargetDescribeAccountAssignmentDeletionStatus> =
  s.enumOf<XAmzTargetDescribeAccountAssignmentDeletionStatus>(
    XAmzTargetDescribeAccountAssignmentDeletionStatus,
  );
