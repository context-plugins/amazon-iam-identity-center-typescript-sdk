import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsAdditionalDetails = {
  /**
   * The trusted context assertion is signed and encrypted by STS. It provides access to
   * sts:identity_context claim in the idToken without JWT parsing Identity context comprises
   * information that Amazon Web Services services use to make authorization decisions when they
   * receive requests.
   */
  identityContext?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsAdditionalDetailsSchema: Schema<AwsAdditionalDetails> = s.object<AwsAdditionalDetails>(
  {
    identityContext: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
