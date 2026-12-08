import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A string that uniquely identifies a reason for the error. */
export const ReasonVariantXztcaq = {
  KmsAccessDeniedException: "KMS_AccessDeniedException",
} as const;
export type ReasonVariantXztcaq =
  | (typeof ReasonVariantXztcaq)[keyof typeof ReasonVariantXztcaq]
  | (string & {});

export const reasonVariantXztcaqSchema: EnumSchema<ReasonVariantXztcaq> =
  s.enumOf<ReasonVariantXztcaq>(ReasonVariantXztcaq);
