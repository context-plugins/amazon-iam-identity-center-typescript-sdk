import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExternalId = {
  /** The issuer for an external identifier. */
  issuer: string;
  /** The identifier issued to this resource by an external identity provider. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalIdSchema: Schema<ExternalId> = s.object<ExternalId>(
  {
    issuer: s.string(),
    id: s.string(),
    _keysMap: {
      issuer: "Issuer",
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
