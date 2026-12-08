import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAccountAssignmentsRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The identifier of the Amazon Web Services account from which to list the assignments. */
  accountId: string;
  /** The ARN of the permission set from which to list assignments. */
  permissionSetArn: string;
  /** The maximum number of results to display for the assignment. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentsRequestSchema: Schema<ListAccountAssignmentsRequest> =
  s.object<ListAccountAssignmentsRequest>(
    {
      instanceArn: s.string(),
      accountId: s.string(),
      permissionSetArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceArn: "InstanceArn",
        accountId: "AccountId",
        permissionSetArn: "PermissionSetArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
