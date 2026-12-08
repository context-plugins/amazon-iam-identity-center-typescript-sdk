import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPermissionSetsProvisionedToAccountResponse = {
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Defines the level of access that an Amazon Web Services account has. */
  permissionSets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPermissionSetsProvisionedToAccountResponseSchema: Schema<ListPermissionSetsProvisionedToAccountResponse> =
  s.object<ListPermissionSetsProvisionedToAccountResponse>(
    {
      nextToken: s.optional(s.string()),
      permissionSets: s.optional(s.array(s.string())),
      _keysMap: {
        nextToken: "NextToken",
        permissionSets: "PermissionSets",
      },
    },
    { additionalProperties: s.json() },
  );
