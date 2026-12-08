import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAssignmentForPrincipalSchema,
  type AccountAssignmentForPrincipal,
} from "./account-assignment-for-principal.js";

export type ListAccountAssignmentsForPrincipalResponse = {
  /** An array list of the account assignments for the principal. */
  accountAssignments?: AccountAssignmentForPrincipal[];
  /**
   * If present, this value indicates that more output is available than is included in the current
   * response. Use this value in the NextToken request parameter in a subsequent call to the
   * operation to get the next part of the output. You should repeat this until the NextToken
   * response element comes back as null. This indicates that this is the last page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentsForPrincipalResponseSchema: Schema<ListAccountAssignmentsForPrincipalResponse> =
  s.object<ListAccountAssignmentsForPrincipalResponse>(
    {
      accountAssignments: s.optional(s.array(s.lazy(() => accountAssignmentForPrincipalSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountAssignments: "AccountAssignments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
