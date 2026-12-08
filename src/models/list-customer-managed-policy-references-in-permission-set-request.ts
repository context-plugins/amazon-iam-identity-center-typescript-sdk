import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** The ARN of the PermissionSet. */
  permissionSetArn: string;
  /** The maximum number of results to display for the list call. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomerManagedPolicyReferencesInPermissionSetRequestSchema: Schema<ListCustomerManagedPolicyReferencesInPermissionSetRequest> =
  s.object<ListCustomerManagedPolicyReferencesInPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
