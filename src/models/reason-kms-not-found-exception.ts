import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the resource not found exception. */
export const ReasonKmsNotFoundException = {
  KmsNotFoundException: "KMS_NotFoundException",
} as const;
export type ReasonKmsNotFoundException =
  | (typeof ReasonKmsNotFoundException)[keyof typeof ReasonKmsNotFoundException]
  | (string & {});

export const reasonKmsNotFoundExceptionSchema: EnumSchema<ReasonKmsNotFoundException> =
  s.enumOf<ReasonKmsNotFoundException>(ReasonKmsNotFoundException);
