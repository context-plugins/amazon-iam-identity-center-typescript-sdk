import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPermissionsBoundaryForPermissionSet = {
  SwbExternalServiceGetPermissionsBoundaryForPermissionSet:
    "SWBExternalService.GetPermissionsBoundaryForPermissionSet",
} as const;
export type XAmzTargetGetPermissionsBoundaryForPermissionSet =
  | (typeof XAmzTargetGetPermissionsBoundaryForPermissionSet)[keyof typeof XAmzTargetGetPermissionsBoundaryForPermissionSet]
  | (string & {});

export const xAmzTargetGetPermissionsBoundaryForPermissionSetSchema: EnumSchema<XAmzTargetGetPermissionsBoundaryForPermissionSet> =
  s.enumOf<XAmzTargetGetPermissionsBoundaryForPermissionSet>(
    XAmzTargetGetPermissionsBoundaryForPermissionSet,
  );
