import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity type for which the assignment will be created. */
export const PrincipalTypeVariantKbcdsz = {
  User: "USER",
  Group: "GROUP",
} as const;
export type PrincipalTypeVariantKbcdsz =
  | (typeof PrincipalTypeVariantKbcdsz)[keyof typeof PrincipalTypeVariantKbcdsz]
  | (string & {});

export const principalTypeVariantKbcdszSchema: EnumSchema<PrincipalTypeVariantKbcdsz> =
  s.enumOf<PrincipalTypeVariantKbcdsz>(PrincipalTypeVariantKbcdsz);
