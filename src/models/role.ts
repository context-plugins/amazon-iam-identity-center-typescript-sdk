import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Role = {
  /** A string containing a role name. For example, "Researcher." */
  value?: string;
  /** A string representing the type of role. For example, "Work." */
  type?: string;
  /** A Boolean value representing whether this is the primary role for the associated resource. */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleSchema: Schema<Role> = s.object<Role>(
  {
    value: s.optional(s.string()),
    type: s.optional(s.string()),
    primary: s.optional(s.boolean()),
    _keysMap: {
      value: "Value",
      type: "Type",
      primary: "Primary",
    },
  },
  { additionalProperties: s.json() },
);
