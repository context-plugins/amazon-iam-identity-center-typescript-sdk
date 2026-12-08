import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceMetadataSchema, type InstanceMetadata } from "./instance-metadata.js";

export type ListInstancesResponse = {
  /** Lists the IAM Identity Center instances that the caller has access to. */
  instances?: InstanceMetadata[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesResponseSchema: Schema<ListInstancesResponse> = s.object<ListInstancesResponse>(
  {
    instances: s.optional(s.array(s.lazy(() => instanceMetadataSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      instances: "Instances",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
