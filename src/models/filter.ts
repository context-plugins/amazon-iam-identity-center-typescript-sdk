import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /**
   * The attribute path that is used to specify which attribute name to search. Length limit is 255
   * characters. For example, UserName is a valid attribute path for the ListUsers API, and
   * DisplayName is a valid attribute path for the ListGroups API.
   */
  attributePath: string;
  /**
   * Represents the data for an attribute. Each attribute value is described as a name-value pair.
   */
  attributeValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    attributePath: s.string(),
    attributeValue: s.string(),
    _keysMap: {
      attributePath: "AttributePath",
      attributeValue: "AttributeValue",
    },
  },
  { additionalProperties: s.json() },
);
