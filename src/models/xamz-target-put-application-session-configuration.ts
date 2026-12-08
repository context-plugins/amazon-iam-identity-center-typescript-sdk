import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutApplicationSessionConfiguration = {
  SwbExternalServicePutApplicationSessionConfiguration:
    "SWBExternalService.PutApplicationSessionConfiguration",
} as const;
export type XAmzTargetPutApplicationSessionConfiguration =
  | (typeof XAmzTargetPutApplicationSessionConfiguration)[keyof typeof XAmzTargetPutApplicationSessionConfiguration]
  | (string & {});

export const xAmzTargetPutApplicationSessionConfigurationSchema: EnumSchema<XAmzTargetPutApplicationSessionConfiguration> =
  s.enumOf<XAmzTargetPutApplicationSessionConfiguration>(XAmzTargetPutApplicationSessionConfiguration);
