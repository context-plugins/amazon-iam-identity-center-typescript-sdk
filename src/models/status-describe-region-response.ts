import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the Region. Valid values are ACTIVE (Region is operational), ADDING (Region
 * replication workflow is in progress), or REMOVING (Region removal workflow is in progress).
 */
export const StatusDescribeRegionResponse = {
  Active: "ACTIVE",
  Adding: "ADDING",
  Removing: "REMOVING",
} as const;
export type StatusDescribeRegionResponse =
  | (typeof StatusDescribeRegionResponse)[keyof typeof StatusDescribeRegionResponse]
  | (string & {});

export const statusDescribeRegionResponseSchema: EnumSchema<StatusDescribeRegionResponse> =
  s.enumOf<StatusDescribeRegionResponse>(StatusDescribeRegionResponse);
