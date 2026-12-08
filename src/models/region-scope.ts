import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which Amazon Web Services Regions to list IAM Identity Center instances from. Valid
 * values: CURRENT_REGION - Lists only the instances in the Region that you call this API from.
 * ALL_REGIONS - Lists the instances that the caller owns or that are shared with the caller across
 * all Regions. If you don't specify a value, the default is CURRENT_REGION.
 */
export const RegionScope = {
  CurrentRegion: "CURRENT_REGION",
  AllRegions: "ALL_REGIONS",
} as const;
export type RegionScope = (typeof RegionScope)[keyof typeof RegionScope] | (string & {});

export const regionScopeSchema: EnumSchema<RegionScope> = s.enumOf<RegionScope>(RegionScope);
