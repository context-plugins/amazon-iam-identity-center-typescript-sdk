import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountAssignmentDeletionStatus = {
  SwbExternalServiceListAccountAssignmentDeletionStatus:
    "SWBExternalService.ListAccountAssignmentDeletionStatus",
} as const;
export type XAmzTargetListAccountAssignmentDeletionStatus =
  | (typeof XAmzTargetListAccountAssignmentDeletionStatus)[keyof typeof XAmzTargetListAccountAssignmentDeletionStatus]
  | (string & {});

export const xAmzTargetListAccountAssignmentDeletionStatusSchema: EnumSchema<XAmzTargetListAccountAssignmentDeletionStatus> =
  s.enumOf<XAmzTargetListAccountAssignmentDeletionStatus>(XAmzTargetListAccountAssignmentDeletionStatus);
