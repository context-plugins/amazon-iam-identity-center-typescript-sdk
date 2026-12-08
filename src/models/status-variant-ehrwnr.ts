import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the application is enabled or disabled. */
export const StatusVariantEhrwnr = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantEhrwnr =
  | (typeof StatusVariantEhrwnr)[keyof typeof StatusVariantEhrwnr]
  | (string & {});

export const statusVariantEhrwnrSchema: EnumSchema<StatusVariantEhrwnr> =
  s.enumOf<StatusVariantEhrwnr>(StatusVariantEhrwnr);
