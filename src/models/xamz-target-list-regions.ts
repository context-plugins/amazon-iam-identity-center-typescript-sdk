import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRegions = {
  SwbExternalServiceListRegions: "SWBExternalService.ListRegions",
} as const;
export type XAmzTargetListRegions =
  | (typeof XAmzTargetListRegions)[keyof typeof XAmzTargetListRegions]
  | (string & {});

export const xAmzTargetListRegionsSchema: EnumSchema<XAmzTargetListRegions> =
  s.enumOf<XAmzTargetListRegions>(XAmzTargetListRegions);
