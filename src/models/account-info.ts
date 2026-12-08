import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountInfo = {
  /** The identifier of the AWS account that is assigned to the user. */
  accountId?: string;
  /** The display name of the AWS account that is assigned to the user. */
  accountName?: string;
  /** The email address of the AWS account that is assigned to the user. */
  emailAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountInfoSchema: Schema<AccountInfo> = s.object<AccountInfo>(
  {
    accountId: s.optional(s.string()),
    accountName: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
