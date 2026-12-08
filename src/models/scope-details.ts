import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScopeDetails = {
  /** The name of the access scope. */
  scope: string;
  /** An array list of ARNs of applications. */
  authorizedTargets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeDetailsSchema: Schema<ScopeDetails> = s.object<ScopeDetails>(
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
