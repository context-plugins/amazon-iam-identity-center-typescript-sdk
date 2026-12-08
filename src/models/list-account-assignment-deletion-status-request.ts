import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationStatusFilterSchema, type OperationStatusFilter } from "./operation-status-filter.js";

export type ListAccountAssignmentDeletionStatusRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The maximum number of results to display for the assignment. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  filter?: OperationStatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentDeletionStatusRequestSchema: Schema<ListAccountAssignmentDeletionStatusRequest> =
  s.object<ListAccountAssignmentDeletionStatusRequest>(
    {
      instanceArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filter: s.optional(s.lazy(() => operationStatusFilterSchema)),
      _keysMap: {
        instanceArn: "InstanceArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filter: "Filter",
      },
    },
    { additionalProperties: s.json() },
  );
