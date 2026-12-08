import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of encryption configuration. */
export const EncryptionStatus = {
  Updating: "UPDATING",
  Enabled: "ENABLED",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type EncryptionStatus = (typeof EncryptionStatus)[keyof typeof EncryptionStatus] | (string & {});

export const encryptionStatusSchema: EnumSchema<EncryptionStatus> =
  s.enumOf<EncryptionStatus>(EncryptionStatus);
