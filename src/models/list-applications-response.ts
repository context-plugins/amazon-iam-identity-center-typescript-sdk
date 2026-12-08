import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSchema, type Application } from "./application.js";

export type ListApplicationsResponse = {
  /** Retrieves all applications associated with the instance. */
  applications?: Application[];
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

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      applications: s.optional(s.array(s.lazy(() => applicationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applications: "Applications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
