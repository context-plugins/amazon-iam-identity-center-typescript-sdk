import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApplicationAssignmentsFilter = {
  /** The ARN of an application. */
  applicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationAssignmentsFilterSchema: Schema<ListApplicationAssignmentsFilter> =
  s.object<ListApplicationAssignmentsFilter>(
    {
      applicationArn: s.optional(s.string()),
      _keysMap: {
        applicationArn: "ApplicationArn",
      },
    },
    { additionalProperties: s.json() },
  );
