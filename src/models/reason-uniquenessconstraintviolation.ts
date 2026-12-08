import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the reason for a conflict error when the service is unable to access a Customer Managed
 * KMS key. For non-KMS permission errors, this field is not included.
 */
export const ReasonUniquenessconstraintviolation = {
  UniquenessConstraintViolation: "UNIQUENESS_CONSTRAINT_VIOLATION",
  ConcurrentModification: "CONCURRENT_MODIFICATION",
} as const;
export type ReasonUniquenessconstraintviolation =
  | (typeof ReasonUniquenessconstraintviolation)[keyof typeof ReasonUniquenessconstraintviolation]
  | (string & {});

export const reasonUniquenessconstraintviolationSchema: EnumSchema<ReasonUniquenessconstraintviolation> =
  s.enumOf<ReasonUniquenessconstraintviolation>(ReasonUniquenessconstraintviolation);
