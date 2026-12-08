import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInstanceAccessControlAttributeConfiguration = {
  SwbExternalServiceDescribeInstanceAccessControlAttributeConfiguration:
    "SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration",
} as const;
export type XAmzTargetDescribeInstanceAccessControlAttributeConfiguration =
  | (typeof XAmzTargetDescribeInstanceAccessControlAttributeConfiguration)[keyof typeof XAmzTargetDescribeInstanceAccessControlAttributeConfiguration]
  | (string & {});

export const xAmzTargetDescribeInstanceAccessControlAttributeConfigurationSchema: EnumSchema<XAmzTargetDescribeInstanceAccessControlAttributeConfiguration> =
  s.enumOf<XAmzTargetDescribeInstanceAccessControlAttributeConfiguration>(
    XAmzTargetDescribeInstanceAccessControlAttributeConfiguration,
  );
