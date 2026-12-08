import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePermissionSet = {
  SwbExternalServiceCreatePermissionSet: "SWBExternalService.CreatePermissionSet",
} as const;
export type XAmzTargetCreatePermissionSet =
  | (typeof XAmzTargetCreatePermissionSet)[keyof typeof XAmzTargetCreatePermissionSet]
  | (string & {});

export const xAmzTargetCreatePermissionSetSchema: EnumSchema<XAmzTargetCreatePermissionSet> =
  s.enumOf<XAmzTargetCreatePermissionSet>(XAmzTargetCreatePermissionSet);
