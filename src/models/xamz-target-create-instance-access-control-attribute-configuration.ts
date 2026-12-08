import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInstanceAccessControlAttributeConfiguration = {
  SwbExternalServiceCreateInstanceAccessControlAttributeConfiguration:
    "SWBExternalService.CreateInstanceAccessControlAttributeConfiguration",
} as const;
export type XAmzTargetCreateInstanceAccessControlAttributeConfiguration =
  | (typeof XAmzTargetCreateInstanceAccessControlAttributeConfiguration)[keyof typeof XAmzTargetCreateInstanceAccessControlAttributeConfiguration]
  | (string & {});

export const xAmzTargetCreateInstanceAccessControlAttributeConfigurationSchema: EnumSchema<XAmzTargetCreateInstanceAccessControlAttributeConfiguration> =
  s.enumOf<XAmzTargetCreateInstanceAccessControlAttributeConfiguration>(
    XAmzTargetCreateInstanceAccessControlAttributeConfiguration,
  );
