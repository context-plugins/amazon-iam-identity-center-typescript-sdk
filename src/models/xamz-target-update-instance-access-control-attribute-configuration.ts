import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInstanceAccessControlAttributeConfiguration = {
  SwbExternalServiceUpdateInstanceAccessControlAttributeConfiguration:
    "SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration",
} as const;
export type XAmzTargetUpdateInstanceAccessControlAttributeConfiguration =
  | (typeof XAmzTargetUpdateInstanceAccessControlAttributeConfiguration)[keyof typeof XAmzTargetUpdateInstanceAccessControlAttributeConfiguration]
  | (string & {});

export const xAmzTargetUpdateInstanceAccessControlAttributeConfigurationSchema: EnumSchema<XAmzTargetUpdateInstanceAccessControlAttributeConfiguration> =
  s.enumOf<XAmzTargetUpdateInstanceAccessControlAttributeConfiguration>(
    XAmzTargetUpdateInstanceAccessControlAttributeConfiguration,
  );
