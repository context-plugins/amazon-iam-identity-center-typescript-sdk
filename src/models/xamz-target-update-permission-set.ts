import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePermissionSet = {
  SwbExternalServiceUpdatePermissionSet: "SWBExternalService.UpdatePermissionSet",
} as const;
export type XAmzTargetUpdatePermissionSet =
  | (typeof XAmzTargetUpdatePermissionSet)[keyof typeof XAmzTargetUpdatePermissionSet]
  | (string & {});

export const xAmzTargetUpdatePermissionSetSchema: EnumSchema<XAmzTargetUpdatePermissionSet> =
  s.enumOf<XAmzTargetUpdatePermissionSet>(XAmzTargetUpdatePermissionSet);
