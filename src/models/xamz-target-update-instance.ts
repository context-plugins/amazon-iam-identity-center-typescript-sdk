import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInstance = {
  SwbExternalServiceUpdateInstance: "SWBExternalService.UpdateInstance",
} as const;
export type XAmzTargetUpdateInstance =
  | (typeof XAmzTargetUpdateInstance)[keyof typeof XAmzTargetUpdateInstance]
  | (string & {});

export const xAmzTargetUpdateInstanceSchema: EnumSchema<XAmzTargetUpdateInstance> =
  s.enumOf<XAmzTargetUpdateInstance>(XAmzTargetUpdateInstance);
