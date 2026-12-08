import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantItemSchema, type GrantItem } from "./grant-item.js";

export type ListApplicationGrantsResponse = {
  /** An array list of structures that describe the requested grants. */
  grants: GrantItem[];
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

export const listApplicationGrantsResponseSchema: Schema<ListApplicationGrantsResponse> =
  s.object<ListApplicationGrantsResponse>(
    {
      grants: s.array(s.lazy(() => grantItemSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        grants: "Grants",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
