import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userBackgroundSessionApplicationStatusSchema,
  type UserBackgroundSessionApplicationStatus,
} from "./user-background-session-application-status.js";

export type PutApplicationSessionConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the application for which to update the session
   * configuration.
   */
  applicationArn: string;
  /** The status of user background sessions for the application. */
  userBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApplicationSessionConfigurationRequestSchema: Schema<PutApplicationSessionConfigurationRequest> =
  s.object<PutApplicationSessionConfigurationRequest>(
    {
      applicationArn: s.string(),
      userBackgroundSessionApplicationStatus: s.optional(
        s.lazy(() => userBackgroundSessionApplicationStatusSchema),
      ),
      _keysMap: {
        applicationArn: "ApplicationArn",
        userBackgroundSessionApplicationStatus: "UserBackgroundSessionApplicationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
