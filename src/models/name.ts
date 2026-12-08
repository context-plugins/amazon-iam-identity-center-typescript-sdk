import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Name = {
  /** A string containing a formatted version of the name for display. */
  formatted?: string;
  /** The family name of the user. */
  familyName?: string;
  /** The given name of the user. */
  givenName?: string;
  /** The middle name of the user. */
  middleName?: string;
  /** The honorific prefix of the user. For example, "Dr." */
  honorificPrefix?: string;
  /** The honorific suffix of the user. For example, "M.D." */
  honorificSuffix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nameSchema: Schema<Name> = s.object<Name>(
  {
    formatted: s.optional(s.string()),
    familyName: s.optional(s.string()),
    givenName: s.optional(s.string()),
    middleName: s.optional(s.string()),
    honorificPrefix: s.optional(s.string()),
    honorificSuffix: s.optional(s.string()),
    _keysMap: {
      formatted: "Formatted",
      familyName: "FamilyName",
      givenName: "GivenName",
      middleName: "MiddleName",
      honorificPrefix: "HonorificPrefix",
      honorificSuffix: "HonorificSuffix",
    },
  },
  { additionalProperties: s.json() },
);
