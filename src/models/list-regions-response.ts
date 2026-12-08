import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionMetadataSchema, type RegionMetadata } from "./region-metadata.js";

export type ListRegionsResponse = {
  /**
   * The list of Regions enabled in the IAM Identity Center instance, including Regions with ACTIVE,
   * ADDING, or REMOVING status.
   */
  regions?: RegionMetadata[];
  /**
   * The pagination token to be used in subsequent calls. If the value is null, then there are no
   * more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRegionsResponseSchema: Schema<ListRegionsResponse> = s.object<ListRegionsResponse>(
  {
    regions: s.optional(s.array(s.lazy(() => regionMetadataSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      regions: "Regions",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
