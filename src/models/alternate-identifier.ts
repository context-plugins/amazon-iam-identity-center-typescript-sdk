import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalIdSchema, type ExternalId } from "./external-id.js";
import { uniqueAttributeSchema, type UniqueAttribute } from "./unique-attribute.js";

/** Exactly one member is set. */
export type AlternateIdentifier = {
  externalId?: ExternalId;
  uniqueAttribute?: UniqueAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alternateIdentifierSchema: Schema<AlternateIdentifier> = s.object<AlternateIdentifier>(
  {
    externalId: s.optional(s.lazy(() => externalIdSchema)),
    uniqueAttribute: s.optional(s.lazy(() => uniqueAttributeSchema)),
    _keysMap: {
      externalId: "ExternalId",
      uniqueAttribute: "UniqueAttribute",
    },
  },
  { additionalProperties: s.json() },
);
