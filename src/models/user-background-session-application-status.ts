import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of user background sessions for the application. */
export const UserBackgroundSessionApplicationStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type UserBackgroundSessionApplicationStatus =
  | (typeof UserBackgroundSessionApplicationStatus)[keyof typeof UserBackgroundSessionApplicationStatus]
  | (string & {});

export const userBackgroundSessionApplicationStatusSchema: EnumSchema<UserBackgroundSessionApplicationStatus> =
  s.enumOf<UserBackgroundSessionApplicationStatus>(UserBackgroundSessionApplicationStatus);
