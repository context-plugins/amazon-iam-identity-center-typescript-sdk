import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInstance = {
  SwbExternalServiceDeleteInstance: "SWBExternalService.DeleteInstance",
} as const;
export type XAmzTargetDeleteInstance =
  | (typeof XAmzTargetDeleteInstance)[keyof typeof XAmzTargetDeleteInstance]
  | (string & {});

export const xAmzTargetDeleteInstanceSchema: EnumSchema<XAmzTargetDeleteInstance> =
  s.enumOf<XAmzTargetDeleteInstance>(XAmzTargetDeleteInstance);
