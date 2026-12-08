import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAccountAssignmentsFilter = {
  /** The ID number of an Amazon Web Services account that filters the results in the response. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentsFilterSchema: Schema<ListAccountAssignmentsFilter> =
  s.object<ListAccountAssignmentsFilter>(
    {
      accountId: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
