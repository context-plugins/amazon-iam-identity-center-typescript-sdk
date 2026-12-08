import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInstanceAccessControlAttributeConfiguration = {
  SwbExternalServiceDeleteInstanceAccessControlAttributeConfiguration:
    "SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration",
} as const;
export type XAmzTargetDeleteInstanceAccessControlAttributeConfiguration =
  | (typeof XAmzTargetDeleteInstanceAccessControlAttributeConfiguration)[keyof typeof XAmzTargetDeleteInstanceAccessControlAttributeConfiguration]
  | (string & {});

export const xAmzTargetDeleteInstanceAccessControlAttributeConfigurationSchema: EnumSchema<XAmzTargetDeleteInstanceAccessControlAttributeConfiguration> =
  s.enumOf<XAmzTargetDeleteInstanceAccessControlAttributeConfiguration>(
    XAmzTargetDeleteInstanceAccessControlAttributeConfiguration,
  );
