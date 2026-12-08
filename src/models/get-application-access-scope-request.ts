import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationAccessScopeRequest = {
  /** Specifies the ARN of the application with the access scope that you want to retrieve. */
  applicationArn: string;
  /** Specifies the name of the access scope for which you want the authorized targets. */
  scope: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAccessScopeRequestSchema: Schema<GetApplicationAccessScopeRequest> =
  s.object<GetApplicationAccessScopeRequest>(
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
