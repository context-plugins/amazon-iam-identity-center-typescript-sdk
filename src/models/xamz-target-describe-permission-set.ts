import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePermissionSet = {
  SwbExternalServiceDescribePermissionSet: "SWBExternalService.DescribePermissionSet",
} as const;
export type XAmzTargetDescribePermissionSet =
  | (typeof XAmzTargetDescribePermissionSet)[keyof typeof XAmzTargetDescribePermissionSet]
  | (string & {});

export const xAmzTargetDescribePermissionSetSchema: EnumSchema<XAmzTargetDescribePermissionSet> =
  s.enumOf<XAmzTargetDescribePermissionSet>(XAmzTargetDescribePermissionSet);
