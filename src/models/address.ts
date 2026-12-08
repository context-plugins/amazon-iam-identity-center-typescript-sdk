import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Address = {
  /** The street of the address. */
  streetAddress?: string;
  /** A string of the address locality. */
  locality?: string;
  /** The region of the address. */
  region?: string;
  /** The postal code of the address. */
  postalCode?: string;
  /** The country of the address. */
  country?: string;
  /** A string containing a formatted version of the address for display. */
  formatted?: string;
  /** A string representing the type of address. For example, "Home." */
  type?: string;
  /**
   * A Boolean value representing whether this is the primary address for the associated resource.
   */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressSchema: Schema<Address> = s.object<Address>(
  {
    streetAddress: s.optional(s.string()),
    locality: s.optional(s.string()),
    region: s.optional(s.string()),
    postalCode: s.optional(s.string()),
    country: s.optional(s.string()),
    formatted: s.optional(s.string()),
    type: s.optional(s.string()),
    primary: s.optional(s.boolean()),
    _keysMap: {
      streetAddress: "StreetAddress",
      locality: "Locality",
      region: "Region",
      postalCode: "PostalCode",
      country: "Country",
      formatted: "Formatted",
      type: "Type",
      primary: "Primary",
    },
  },
  { additionalProperties: s.json() },
);
