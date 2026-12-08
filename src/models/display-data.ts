import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisplayData = {
  /** The name of the application provider that appears in the portal. */
  displayName?: string;
  /** A URL that points to an icon that represents the application provider. */
  iconUrl?: string;
  /** The description of the application provider that appears in the portal. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayDataSchema: Schema<DisplayData> = s.object<DisplayData>(
  {
    displayName: s.optional(s.string()),
    iconUrl: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      displayName: "DisplayName",
      iconUrl: "IconUrl",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
