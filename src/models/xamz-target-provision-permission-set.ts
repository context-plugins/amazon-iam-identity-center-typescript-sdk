import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetProvisionPermissionSet = {
  SwbExternalServiceProvisionPermissionSet: "SWBExternalService.ProvisionPermissionSet",
} as const;
export type XAmzTargetProvisionPermissionSet =
  | (typeof XAmzTargetProvisionPermissionSet)[keyof typeof XAmzTargetProvisionPermissionSet]
  | (string & {});

export const xAmzTargetProvisionPermissionSetSchema: EnumSchema<XAmzTargetProvisionPermissionSet> =
  s.enumOf<XAmzTargetProvisionPermissionSet>(XAmzTargetProvisionPermissionSet);
