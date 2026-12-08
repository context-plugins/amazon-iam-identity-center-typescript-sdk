import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRegionsRequest = {
  /** The Amazon Resource Name (ARN) of the IAM Identity Center instance. */
  instanceArn: string;
  /** The maximum number of results to return in a single call. Default is 100. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRegionsRequestSchema: Schema<ListRegionsRequest> = s.object<ListRegionsRequest>(
  {
    instanceArn: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      instanceArn: "InstanceArn",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
