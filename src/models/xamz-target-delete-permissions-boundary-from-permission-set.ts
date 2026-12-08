import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePermissionsBoundaryFromPermissionSet = {
  SwbExternalServiceDeletePermissionsBoundaryFromPermissionSet:
    "SWBExternalService.DeletePermissionsBoundaryFromPermissionSet",
} as const;
export type XAmzTargetDeletePermissionsBoundaryFromPermissionSet =
  | (typeof XAmzTargetDeletePermissionsBoundaryFromPermissionSet)[keyof typeof XAmzTargetDeletePermissionsBoundaryFromPermissionSet]
  | (string & {});

export const xAmzTargetDeletePermissionsBoundaryFromPermissionSetSchema: EnumSchema<XAmzTargetDeletePermissionsBoundaryFromPermissionSet> =
  s.enumOf<XAmzTargetDeletePermissionsBoundaryFromPermissionSet>(
    XAmzTargetDeletePermissionsBoundaryFromPermissionSet,
  );
