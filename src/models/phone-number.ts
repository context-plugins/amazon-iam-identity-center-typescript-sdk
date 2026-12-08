import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumber = {
  /** A string containing a phone number. For example, "8675309" or "+1 (800) 123-4567". */
  value?: string;
  /** A string representing the type of a phone number. For example, "Mobile." */
  type?: string;
  /**
   * A Boolean value representing whether this is the primary phone number for the associated
   * resource.
   */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberSchema: Schema<PhoneNumber> = s.object<PhoneNumber>(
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
