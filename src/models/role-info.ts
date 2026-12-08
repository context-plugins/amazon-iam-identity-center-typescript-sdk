import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleInfo = {
  /** The friendly name of the role that is assigned to the user. */
  roleName?: string;
  /** The identifier of the AWS account assigned to the user. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleInfoSchema: Schema<RoleInfo> = s.object<RoleInfo>(
  {
    roleName: s.optional(s.string()),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
