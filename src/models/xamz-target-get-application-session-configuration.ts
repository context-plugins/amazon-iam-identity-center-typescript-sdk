import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApplicationSessionConfiguration = {
  SwbExternalServiceGetApplicationSessionConfiguration:
    "SWBExternalService.GetApplicationSessionConfiguration",
} as const;
export type XAmzTargetGetApplicationSessionConfiguration =
  | (typeof XAmzTargetGetApplicationSessionConfiguration)[keyof typeof XAmzTargetGetApplicationSessionConfiguration]
  | (string & {});

export const xAmzTargetGetApplicationSessionConfigurationSchema: EnumSchema<XAmzTargetGetApplicationSessionConfiguration> =
  s.enumOf<XAmzTargetGetApplicationSessionConfiguration>(XAmzTargetGetApplicationSessionConfiguration);
