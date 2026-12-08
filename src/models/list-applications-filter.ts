import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApplicationsFilter = {
  /** An Amazon Web Services account ID number that filters the results in the response. */
  applicationAccount?: string;
  /** The ARN of an application provider that can filter the results in the response. */
  applicationProvider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsFilterSchema: Schema<ListApplicationsFilter> = s.object<ListApplicationsFilter>(
  {
    applicationAccount: s.optional(s.string()),
    applicationProvider: s.optional(s.string()),
    _keysMap: {
      applicationAccount: "ApplicationAccount",
      applicationProvider: "ApplicationProvider",
    },
  },
  { additionalProperties: s.json() },
);
