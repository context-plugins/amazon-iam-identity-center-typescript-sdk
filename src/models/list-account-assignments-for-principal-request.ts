import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listAccountAssignmentsFilterSchema,
  type ListAccountAssignmentsFilter,
} from "./list-account-assignments-filter.js";
import {
  principalTypeListAccountAssignmentsForPrincipalRequestSchema,
  type PrincipalTypeListAccountAssignmentsForPrincipalRequest,
} from "./principal-type-list-account-assignments-for-principal-request.js";

export type ListAccountAssignmentsForPrincipalRequest = {
  /** Specifies the ARN of the instance of IAM Identity Center that contains the principal. */
  instanceArn: string;
  /** Specifies the principal for which you want to retrieve the list of account assignments. */
  principalId: string;
  /** Specifies the type of the principal. */
  principalType: PrincipalTypeListAccountAssignmentsForPrincipalRequest;
  filter?: ListAccountAssignmentsFilter;
  /**
   * Specifies that you want to receive the next page of results. Valid only if you received a
   * NextToken response in the previous request. If you did, it indicates that more output is
   * available. Set this parameter to the value provided by the previous call's NextToken response
   * to request the next page of results.
   */
  nextToken?: string;
  /**
   * Specifies the total number of results that you want included in each response. If additional
   * items exist beyond the number you specify, the NextToken response element is returned with a
   * value (not null). Include the specified value as the NextToken request parameter in the next
   * call to the operation to get the next set of results. Note that the service might return fewer
   * results than the maximum even when there are more results available. You should check NextToken
   * after every operation to ensure that you receive all of the results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentsForPrincipalRequestSchema: Schema<ListAccountAssignmentsForPrincipalRequest> =
  s.object<ListAccountAssignmentsForPrincipalRequest>(
    {
      instanceArn: s.string(),
      principalId: s.string(),
      principalType: principalTypeListAccountAssignmentsForPrincipalRequestSchema,
      filter: s.optional(s.lazy(() => listAccountAssignmentsFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        instanceArn: "InstanceArn",
        principalId: "PrincipalId",
        principalType: "PrincipalType",
        filter: "Filter",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
