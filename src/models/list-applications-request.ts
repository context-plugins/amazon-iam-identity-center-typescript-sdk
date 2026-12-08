import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listApplicationsFilterSchema, type ListApplicationsFilter } from "./list-applications-filter.js";

export type ListApplicationsRequest = {
  /**
   * The ARN of the IAM Identity Center application under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /**
   * Specifies the total number of results that you want included in each response. If additional
   * items exist beyond the number you specify, the NextToken response element is returned with a
   * value (not null). Include the specified value as the NextToken request parameter in the next
   * call to the operation to get the next set of results. Note that the service might return fewer
   * results than the maximum even when there are more results available. You should check NextToken
   * after every operation to ensure that you receive all of the results.
   */
  maxResults?: number;
  /**
   * Specifies that you want to receive the next page of results. Valid only if you received a
   * NextToken response in the previous request. If you did, it indicates that more output is
   * available. Set this parameter to the value provided by the previous call's NextToken response
   * to request the next page of results.
   */
  nextToken?: string;
  filter?: ListApplicationsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsRequestSchema: Schema<ListApplicationsRequest> =
  s.object<ListApplicationsRequest>(
    {
      instanceArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filter: s.optional(s.lazy(() => listApplicationsFilterSchema)),
      _keysMap: {
        instanceArn: "InstanceArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filter: "Filter",
      },
    },
    { additionalProperties: s.json() },
  );
