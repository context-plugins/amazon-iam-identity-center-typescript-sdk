import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Photo = {
  /**
   * The photo data or URL. Supported formats include jpg, jpeg, png, and gif. This field is
   * required for all photo entries.
   */
  value: string;
  /**
   * The type of photo. This field is optional and can be used to categorize different types of
   * photos.
   */
  type?: string;
  /**
   * A human-readable description of the photo for display purposes. This optional field provides
   * context about the photo.
   */
  display?: string;
  /**
   * Specifies whether this is the user's primary photo. Default value is false. Only one photo can
   * be designated as primary per user.
   */
  primary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const photoSchema: Schema<Photo> = s.object<Photo>(
  {
    value: s.string(),
    type: s.optional(s.string()),
    display: s.optional(s.string()),
    primary: s.optional(s.boolean()),
    _keysMap: {
      value: "Value",
      type: "Type",
      display: "Display",
      primary: "Primary",
    },
  },
  { additionalProperties: s.json() },
);
