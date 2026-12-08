import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeApplicationProvider = {
  SwbExternalServiceDescribeApplicationProvider: "SWBExternalService.DescribeApplicationProvider",
} as const;
export type XAmzTargetDescribeApplicationProvider =
  | (typeof XAmzTargetDescribeApplicationProvider)[keyof typeof XAmzTargetDescribeApplicationProvider]
  | (string & {});

export const xAmzTargetDescribeApplicationProviderSchema: EnumSchema<XAmzTargetDescribeApplicationProvider> =
  s.enumOf<XAmzTargetDescribeApplicationProvider>(XAmzTargetDescribeApplicationProvider);
