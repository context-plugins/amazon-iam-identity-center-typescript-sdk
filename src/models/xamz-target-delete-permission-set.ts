import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePermissionSet = {
  SwbExternalServiceDeletePermissionSet: "SWBExternalService.DeletePermissionSet",
} as const;
export type XAmzTargetDeletePermissionSet =
  | (typeof XAmzTargetDeletePermissionSet)[keyof typeof XAmzTargetDeletePermissionSet]
  | (string & {});

export const xAmzTargetDeletePermissionSetSchema: EnumSchema<XAmzTargetDeletePermissionSet> =
  s.enumOf<XAmzTargetDeletePermissionSet>(XAmzTargetDeletePermissionSet);
