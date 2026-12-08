import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the throttling exception. */
export const ReasonKmsThrottlingException = {
  KmsThrottlingException: "KMS_ThrottlingException",
} as const;
export type ReasonKmsThrottlingException =
  | (typeof ReasonKmsThrottlingException)[keyof typeof ReasonKmsThrottlingException]
  | (string & {});

export const reasonKmsThrottlingExceptionSchema: EnumSchema<ReasonKmsThrottlingException> =
  s.enumOf<ReasonKmsThrottlingException>(ReasonKmsThrottlingException);
