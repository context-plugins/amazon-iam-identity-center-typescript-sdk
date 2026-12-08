import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessControlAttributeValue = {
  /** The identity source to use when mapping a specified attribute to IAM Identity Center. */
  source: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlAttributeValueSchema: Schema<AccessControlAttributeValue> =
  s.object<AccessControlAttributeValue>(
    {
      source: s.array(s.string()),
      _keysMap: {
        source: "Source",
      },
    },
    { additionalProperties: s.json() },
  );
