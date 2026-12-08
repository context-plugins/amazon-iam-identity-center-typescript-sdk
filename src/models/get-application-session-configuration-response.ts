import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userBackgroundSessionApplicationStatusSchema,
  type UserBackgroundSessionApplicationStatus,
} from "./user-background-session-application-status.js";

export type GetApplicationSessionConfigurationResponse = {
  /** The status of user background sessions for the application. */
  userBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationSessionConfigurationResponseSchema: Schema<GetApplicationSessionConfigurationResponse> =
  s.object<GetApplicationSessionConfigurationResponse>(
    {
      userBackgroundSessionApplicationStatus: s.optional(
        s.lazy(() => userBackgroundSessionApplicationStatusSchema),
      ),
      _keysMap: {
        userBackgroundSessionApplicationStatus: "UserBackgroundSessionApplicationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
