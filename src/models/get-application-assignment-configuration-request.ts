import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationAssignmentConfigurationRequest = {
  /**
   * Specifies the ARN of the application. For more information about ARNs, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services General
   * Reference.
   */
  applicationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAssignmentConfigurationRequestSchema: Schema<GetApplicationAssignmentConfigurationRequest> =
  s.object<GetApplicationAssignmentConfigurationRequest>(
    {
      applicationArn: s.string(),
      _keysMap: {
        applicationArn: "ApplicationArn",
      },
    },
    { additionalProperties: s.json() },
  );
