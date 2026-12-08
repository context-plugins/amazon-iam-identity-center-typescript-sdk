import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApplicationAccessScopeRequest = {
  /** Specifies the ARN of the application with the access scope to delete. */
  applicationArn: string;
  /** Specifies the name of the access scope to remove from the application. */
  scope: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationAccessScopeRequestSchema: Schema<DeleteApplicationAccessScopeRequest> =
  s.object<DeleteApplicationAccessScopeRequest>(
    {
      applicationArn: s.string(),
      scope: s.string(),
      _keysMap: {
        applicationArn: "ApplicationArn",
        scope: "Scope",
      },
    },
    { additionalProperties: s.json() },
  );
