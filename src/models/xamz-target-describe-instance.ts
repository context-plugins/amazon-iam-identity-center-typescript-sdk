import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInstance = {
  SwbExternalServiceDescribeInstance: "SWBExternalService.DescribeInstance",
} as const;
export type XAmzTargetDescribeInstance =
  | (typeof XAmzTargetDescribeInstance)[keyof typeof XAmzTargetDescribeInstance]
  | (string & {});

export const xAmzTargetDescribeInstanceSchema: EnumSchema<XAmzTargetDescribeInstance> =
  s.enumOf<XAmzTargetDescribeInstance>(XAmzTargetDescribeInstance);
