import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationSessionConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the application for which to retrieve the session
   * configuration.
   */
  applicationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationSessionConfigurationRequestSchema: Schema<GetApplicationSessionConfigurationRequest> =
  s.object<GetApplicationSessionConfigurationRequest>(
    {
      applicationArn: s.string(),
      _keysMap: {
        applicationArn: "ApplicationArn",
      },
    },
    { additionalProperties: s.json() },
  );
