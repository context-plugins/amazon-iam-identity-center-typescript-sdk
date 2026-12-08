import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPermissionSets = {
  SwbExternalServiceListPermissionSets: "SWBExternalService.ListPermissionSets",
} as const;
export type XAmzTargetListPermissionSets =
  | (typeof XAmzTargetListPermissionSets)[keyof typeof XAmzTargetListPermissionSets]
  | (string & {});

export const xAmzTargetListPermissionSetsSchema: EnumSchema<XAmzTargetListPermissionSets> =
  s.enumOf<XAmzTargetListPermissionSets>(XAmzTargetListPermissionSets);
