import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApplication = {
  SwbExternalServiceDeleteApplication: "SWBExternalService.DeleteApplication",
} as const;
export type XAmzTargetDeleteApplication =
  | (typeof XAmzTargetDeleteApplication)[keyof typeof XAmzTargetDeleteApplication]
  | (string & {});

export const xAmzTargetDeleteApplicationSchema: EnumSchema<XAmzTargetDeleteApplication> =
  s.enumOf<XAmzTargetDeleteApplication>(XAmzTargetDeleteApplication);
