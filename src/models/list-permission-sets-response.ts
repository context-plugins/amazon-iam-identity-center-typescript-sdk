import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPermissionSetsResponse = {
  /** Defines the level of access on an Amazon Web Services account. */
  permissionSets?: string[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPermissionSetsResponseSchema: Schema<ListPermissionSetsResponse> =
  s.object<ListPermissionSetsResponse>(
    {
      permissionSets: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        permissionSets: "PermissionSets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
