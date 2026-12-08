import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAccountAssignmentCreationStatus = {
  SwbExternalServiceListAccountAssignmentCreationStatus:
    "SWBExternalService.ListAccountAssignmentCreationStatus",
} as const;
export type XAmzTargetListAccountAssignmentCreationStatus =
  | (typeof XAmzTargetListAccountAssignmentCreationStatus)[keyof typeof XAmzTargetListAccountAssignmentCreationStatus]
  | (string & {});

export const xAmzTargetListAccountAssignmentCreationStatusSchema: EnumSchema<XAmzTargetListAccountAssignmentCreationStatus> =
  s.enumOf<XAmzTargetListAccountAssignmentCreationStatus>(XAmzTargetListAccountAssignmentCreationStatus);
