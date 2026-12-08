import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAssignmentSchema, type AccountAssignment } from "./account-assignment.js";

export type ListAccountAssignmentsResponse = {
  /**
   * The list of assignments that match the input Amazon Web Services account and permission set.
   */
  accountAssignments?: AccountAssignment[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentsResponseSchema: Schema<ListAccountAssignmentsResponse> =
  s.object<ListAccountAssignmentsResponse>(
    {
      accountAssignments: s.optional(s.array(s.lazy(() => accountAssignmentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountAssignments: "AccountAssignments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
