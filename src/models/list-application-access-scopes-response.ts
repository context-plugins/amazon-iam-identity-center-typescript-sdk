import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeDetailsSchema, type ScopeDetails } from "./scope-details.js";

export type ListApplicationAccessScopesResponse = {
  /**
   * An array list of access scopes and their authorized targets that are associated with the
   * application.
   */
  scopes: ScopeDetails[];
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

export const listApplicationAccessScopesResponseSchema: Schema<ListApplicationAccessScopesResponse> =
  s.object<ListApplicationAccessScopesResponse>(
    {
      scopes: s.array(s.lazy(() => scopeDetailsSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scopes: "Scopes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
