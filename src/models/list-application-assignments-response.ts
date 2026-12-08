import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationAssignmentSchema, type ApplicationAssignment } from "./application-assignment.js";

export type ListApplicationAssignmentsResponse = {
  /** The list of users assigned to an application. */
  applicationAssignments?: ApplicationAssignment[];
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

export const listApplicationAssignmentsResponseSchema: Schema<ListApplicationAssignmentsResponse> =
  s.object<ListApplicationAssignmentsResponse>(
    {
      applicationAssignments: s.optional(s.array(s.lazy(() => applicationAssignmentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationAssignments: "ApplicationAssignments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
