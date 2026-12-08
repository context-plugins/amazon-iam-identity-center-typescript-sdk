import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeApplication = {
  SwbExternalServiceDescribeApplication: "SWBExternalService.DescribeApplication",
} as const;
export type XAmzTargetDescribeApplication =
  | (typeof XAmzTargetDescribeApplication)[keyof typeof XAmzTargetDescribeApplication]
  | (string & {});

export const xAmzTargetDescribeApplicationSchema: EnumSchema<XAmzTargetDescribeApplication> =
  s.enumOf<XAmzTargetDescribeApplication>(XAmzTargetDescribeApplication);
