import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the Region. Valid values are ACTIVE (Region is operational), ADDING (Region
 * extension workflow is in progress), or REMOVING (Region removal workflow is in progress).
 */
export const StatusRegionMetadata = {
  Active: "ACTIVE",
  Adding: "ADDING",
  Removing: "REMOVING",
} as const;
export type StatusRegionMetadata =
  | (typeof StatusRegionMetadata)[keyof typeof StatusRegionMetadata]
  | (string & {});

export const statusRegionMetadataSchema: EnumSchema<StatusRegionMetadata> =
  s.enumOf<StatusRegionMetadata>(StatusRegionMetadata);
