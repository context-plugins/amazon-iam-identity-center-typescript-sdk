import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceServerScopeDetails = {
  /** The description of an access scope for a resource server. */
  longDescription?: string;
  /** The title of an access scope for a resource server. */
  detailedTitle?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceServerScopeDetailsSchema: Schema<ResourceServerScopeDetails> =
  s.object<ResourceServerScopeDetails>(
    {
      longDescription: s.optional(s.string()),
      detailedTitle: s.optional(s.string()),
      _keysMap: {
        longDescription: "LongDescription",
        detailedTitle: "DetailedTitle",
      },
    },
    { additionalProperties: s.json() },
  );
