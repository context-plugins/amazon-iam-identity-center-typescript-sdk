import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationAssignmentForPrincipalSchema,
  type ApplicationAssignmentForPrincipal,
} from "./application-assignment-for-principal.js";

export type ListApplicationAssignmentsForPrincipalResponse = {
  /** An array list of the application assignments for the specified principal. */
  applicationAssignments?: ApplicationAssignmentForPrincipal[];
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

export const listApplicationAssignmentsForPrincipalResponseSchema: Schema<ListApplicationAssignmentsForPrincipalResponse> =
  s.object<ListApplicationAssignmentsForPrincipalResponse>(
    {
      applicationAssignments: s.optional(s.array(s.lazy(() => applicationAssignmentForPrincipalSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationAssignments: "ApplicationAssignments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
