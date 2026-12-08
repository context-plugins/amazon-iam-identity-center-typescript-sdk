import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutApplicationAccessScopeRequest = {
  /** Specifies the name of the access scope to be associated with the specified targets. */
  scope: string;
  /**
   * Specifies an array list of ARNs that represent the authorized targets for this access scope.
   */
  authorizedTargets?: string[];
  /**
   * Specifies the ARN of the application with the access scope with the targets to add or update.
   */
  applicationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApplicationAccessScopeRequestSchema: Schema<PutApplicationAccessScopeRequest> =
  s.object<PutApplicationAccessScopeRequest>(
    {
      scope: s.string(),
      authorizedTargets: s.optional(s.array(s.string())),
      applicationArn: s.string(),
      _keysMap: {
        scope: "Scope",
        authorizedTargets: "AuthorizedTargets",
        applicationArn: "ApplicationArn",
      },
    },
    { additionalProperties: s.json() },
  );
