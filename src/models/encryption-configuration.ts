import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type EncryptionConfiguration = {
  /** The type of KMS key used for encryption. */
  keyType: KeyType;
  /**
   * The ARN of the KMS key used to encrypt data. Required when KeyType is CUSTOMER_MANAGED_KEY.
   * Cannot be specified when KeyType is AWS_OWNED_KMS_KEY.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      keyType: keyTypeSchema,
      kmsKeyArn: s.optional(s.string()),
      _keysMap: {
        keyType: "KeyType",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
