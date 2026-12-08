import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the user account. */
export const UserStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus] | (string & {});

export const userStatusSchema: EnumSchema<UserStatus> = s.enumOf<UserStatus>(UserStatus);
