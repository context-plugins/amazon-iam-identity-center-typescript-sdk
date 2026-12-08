import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Email = {
  /** A string containing an email address. For example, "johndoe@amazon.com." */
  value?: string;
  /** A string representing the type of address. For example, "Work." */
  type?: string;
  /**
   * A Boolean value representing whether this is the primary email address for the associated
   * resource.
   */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailSchema: Schema<Email> = s.object<Email>(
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
