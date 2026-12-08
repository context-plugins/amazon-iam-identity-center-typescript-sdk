import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationAccessScopeResponse = {
  /** The name of the access scope that can be used with the authorized targets. */
  scope: string;
  /** An array of authorized targets associated with this access scope. */
  authorizedTargets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAccessScopeResponseSchema: Schema<GetApplicationAccessScopeResponse> =
  s.object<GetApplicationAccessScopeResponse>(
    {
      scope: s.string(),
      authorizedTargets: s.optional(s.array(s.string())),
      _keysMap: {
        scope: "Scope",
        authorizedTargets: "AuthorizedTargets",
      },
    },
    { additionalProperties: s.json() },
  );
