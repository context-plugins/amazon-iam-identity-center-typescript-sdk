import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantTypeGrantItemSchema, type GrantTypeGrantItem } from "./grant-type-grant-item.js";
import { grantSchema, type Grant } from "./grant.js";

export type GrantItem = {
  /** The type of the selected grant. */
  grantType: GrantTypeGrantItem;
  /** Exactly one member is set. */
  grant: Grant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantItemSchema: Schema<GrantItem> = s.object<GrantItem>(
  {
    grantType: grantTypeGrantItemSchema,
    grant: grantSchema,
    _keysMap: {
      grantType: "GrantType",
      grant: "Grant",
    },
  },
  { additionalProperties: s.json() },
);
