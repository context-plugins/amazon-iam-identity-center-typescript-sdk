import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDescribeRegionResponseSchema,
  type StatusDescribeRegionResponse,
} from "./status-describe-region-response.js";

export type DescribeRegionResponse = {
  /** The Amazon Web Services Region name. */
  regionName?: string;
  /**
   * The current status of the Region. Valid values are ACTIVE (Region is operational), ADDING
   * (Region replication workflow is in progress), or REMOVING (Region removal workflow is in
   * progress).
   */
  status?: StatusDescribeRegionResponse;
  /**
   * The timestamp when the Region was added to the IAM Identity Center instance. For the primary
   * Region, this is the IAM Identity Center instance creation time.
   */
  addedDate?: Date;
  /**
   * Indicates whether this is the primary Region where the IAM Identity Center instance was
   * originally enabled. For more information on the difference between the primary Region and
   * additional Regions, see IAM Identity Center User Guide
   */
  isPrimaryRegion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegionResponseSchema: Schema<DescribeRegionResponse> = s.object<DescribeRegionResponse>(
  {
    regionName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDescribeRegionResponseSchema)),
    addedDate: s.optional(s.dateTime()),
    isPrimaryRegion: s.optional(s.boolean()),
    _keysMap: {
      regionName: "RegionName",
      status: "Status",
      addedDate: "AddedDate",
      isPrimaryRegion: "IsPrimaryRegion",
    },
  },
  { additionalProperties: s.json() },
);
