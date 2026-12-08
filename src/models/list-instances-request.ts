import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionScopeSchema, type RegionScope } from "./region-scope.js";

export type ListInstancesRequest = {
  /** The maximum number of results to display for the instance. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /**
   * Specifies which Amazon Web Services Regions to list IAM Identity Center instances from. Valid
   * values: CURRENT_REGION - Lists only the instances in the Region that you call this API from.
   * ALL_REGIONS - Lists the instances that the caller owns or that are shared with the caller
   * across all Regions. If you don't specify a value, the default is CURRENT_REGION.
   */
  regionScope?: RegionScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesRequestSchema: Schema<ListInstancesRequest> = s.object<ListInstancesRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    regionScope: s.optional(s.lazy(() => regionScopeSchema)),
    _keysMap: {
      maxResults: "MaxResults",
      nextToken: "NextToken",
      regionScope: "RegionScope",
    },
  },
  { additionalProperties: s.json() },
);
