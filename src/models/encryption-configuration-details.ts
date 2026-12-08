import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionStatusSchema, type EncryptionStatus } from "./encryption-status.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type EncryptionConfigurationDetails = {
  /** The type of KMS key used for encryption. */
  keyType?: KeyType;
  /** The ARN of the KMS key currently used to encrypt data in your IAM Identity Center instance. */
  kmsKeyArn?: string;
  /** The current status of encryption configuration. */
  encryptionStatus?: EncryptionStatus;
  /**
   * Provides additional context about the current encryption status. This field is particularly
   * useful when the encryption status is UPDATE_FAILED. When encryption configuration update fails,
   * this field contains information about the cause, which may include KMS key access issues, key
   * not found errors, invalid key configuration, key in an invalid state, or a disabled key.
   */
  encryptionStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationDetailsSchema: Schema<EncryptionConfigurationDetails> =
  s.object<EncryptionConfigurationDetails>(
    {
      keyType: s.optional(s.lazy(() => keyTypeSchema)),
      kmsKeyArn: s.optional(s.string()),
      encryptionStatus: s.optional(s.lazy(() => encryptionStatusSchema)),
      encryptionStatusReason: s.optional(s.string()),
      _keysMap: {
        keyType: "KeyType",
        kmsKeyArn: "KmsKeyArn",
        encryptionStatus: "EncryptionStatus",
        encryptionStatusReason: "EncryptionStatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
