import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusRegionMetadataSchema, type StatusRegionMetadata } from "./status-region-metadata.js";

export type RegionMetadata = {
  /** The Amazon Web Services Region name. */
  regionName?: string;
  /**
   * The current status of the Region. Valid values are ACTIVE (Region is operational), ADDING
   * (Region extension workflow is in progress), or REMOVING (Region removal workflow is in
   * progress).
   */
  status?: StatusRegionMetadata;
  /**
   * The timestamp when the Region was added to the IAM Identity Center instance. For the primary
   * Region, this is the instance creation time.
   */
  addedDate?: Date;
  /**
   * Indicates whether this is the primary Region where the IAM Identity Center instance was
   * originally enabled. The primary Region cannot be removed.
   */
  isPrimaryRegion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionMetadataSchema: Schema<RegionMetadata> = s.object<RegionMetadata>(
  {
    regionName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRegionMetadataSchema)),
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
