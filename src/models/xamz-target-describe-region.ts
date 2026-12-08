import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRegion = {
  SwbExternalServiceDescribeRegion: "SWBExternalService.DescribeRegion",
} as const;
export type XAmzTargetDescribeRegion =
  | (typeof XAmzTargetDescribeRegion)[keyof typeof XAmzTargetDescribeRegion]
  | (string & {});

export const xAmzTargetDescribeRegionSchema: EnumSchema<XAmzTargetDescribeRegion> =
  s.enumOf<XAmzTargetDescribeRegion>(XAmzTargetDescribeRegion);
