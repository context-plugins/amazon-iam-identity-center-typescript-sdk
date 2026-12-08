import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInlinePolicyForPermissionSet = {
  SwbExternalServiceGetInlinePolicyForPermissionSet: "SWBExternalService.GetInlinePolicyForPermissionSet",
} as const;
export type XAmzTargetGetInlinePolicyForPermissionSet =
  | (typeof XAmzTargetGetInlinePolicyForPermissionSet)[keyof typeof XAmzTargetGetInlinePolicyForPermissionSet]
  | (string & {});

export const xAmzTargetGetInlinePolicyForPermissionSetSchema: EnumSchema<XAmzTargetGetInlinePolicyForPermissionSet> =
  s.enumOf<XAmzTargetGetInlinePolicyForPermissionSet>(XAmzTargetGetInlinePolicyForPermissionSet);
