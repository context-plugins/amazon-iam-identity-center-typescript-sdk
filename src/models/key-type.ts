import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of KMS key used for encryption. */
export const KeyType = {
  AwsOwnedKmsKey: "AWS_OWNED_KMS_KEY",
  CustomerManagedKey: "CUSTOMER_MANAGED_KEY",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);
