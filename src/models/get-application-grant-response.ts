import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantSchema, type Grant } from "./grant.js";

export type GetApplicationGrantResponse = {
  /** Exactly one member is set. */
  grant: Grant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationGrantResponseSchema: Schema<GetApplicationGrantResponse> =
  s.object<GetApplicationGrantResponse>(
    {
      grant: grantSchema,
      _keysMap: {
        grant: "Grant",
      },
    },
    { additionalProperties: s.json() },
  );
