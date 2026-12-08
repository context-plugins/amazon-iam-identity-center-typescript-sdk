import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for the throttling error when the service is unable to access a Customer
 * Managed KMS key. For non-KMS permission errors, this field is not included.
 */
export const ReasonKmsthrottling = {
  KmsThrottling: "KMS_THROTTLING",
} as const;
export type ReasonKmsthrottling =
  | (typeof ReasonKmsthrottling)[keyof typeof ReasonKmsthrottling]
  | (string & {});

export const reasonKmsthrottlingSchema: EnumSchema<ReasonKmsthrottling> =
  s.enumOf<ReasonKmsthrottling>(ReasonKmsthrottling);
