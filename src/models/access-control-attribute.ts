import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessControlAttributeValueSchema,
  type AccessControlAttributeValue,
} from "./access-control-attribute-value.js";

export type AccessControlAttribute = {
  /**
   * The name of the attribute associated with your identities in your identity source. This is used
   * to map a specified attribute in your identity source with an attribute in IAM Identity Center.
   */
  key: string;
  value: AccessControlAttributeValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlAttributeSchema: Schema<AccessControlAttribute> = s.object<AccessControlAttribute>(
  {
    key: s.string(),
    value: accessControlAttributeValueSchema,
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
