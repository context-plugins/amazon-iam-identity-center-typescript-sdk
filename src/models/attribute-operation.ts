import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeOperation = {
  /**
   * A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.
   */
  attributePath: string;
  /**
   * The value of the attribute. This is a Document type. This type is not supported by Java V1, Go
   * V1, and older versions of the CLI.
   */
  attributeValue?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeOperationSchema: Schema<AttributeOperation> = s.object<AttributeOperation>(
  {
    attributePath: s.string(),
    attributeValue: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      attributePath: "AttributePath",
      attributeValue: "AttributeValue",
    },
  },
  { additionalProperties: s.json() },
);
