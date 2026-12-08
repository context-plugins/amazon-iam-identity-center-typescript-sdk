import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPermissionsBoundaryToPermissionSet = {
  SwbExternalServicePutPermissionsBoundaryToPermissionSet:
    "SWBExternalService.PutPermissionsBoundaryToPermissionSet",
} as const;
export type XAmzTargetPutPermissionsBoundaryToPermissionSet =
  | (typeof XAmzTargetPutPermissionsBoundaryToPermissionSet)[keyof typeof XAmzTargetPutPermissionsBoundaryToPermissionSet]
  | (string & {});

export const xAmzTargetPutPermissionsBoundaryToPermissionSetSchema: EnumSchema<XAmzTargetPutPermissionsBoundaryToPermissionSet> =
  s.enumOf<XAmzTargetPutPermissionsBoundaryToPermissionSet>(XAmzTargetPutPermissionsBoundaryToPermissionSet);
