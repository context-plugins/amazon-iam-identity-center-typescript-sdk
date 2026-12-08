import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutApplicationAssignmentConfigurationRequest = {
  /**
   * Specifies the ARN of the application. For more information about ARNs, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services General
   * Reference.
   */
  applicationArn: string;
  /**
   * If AssignmentsRequired is true (default value), users don’t have access to the application
   * unless an assignment is created using the CreateApplicationAssignment API. If false, all users
   * have access to the application.
   */
  assignmentRequired: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApplicationAssignmentConfigurationRequestSchema: Schema<PutApplicationAssignmentConfigurationRequest> =
  s.object<PutApplicationAssignmentConfigurationRequest>(
    {
      applicationArn: s.string(),
      assignmentRequired: s.boolean(),
      _keysMap: {
        applicationArn: "ApplicationArn",
        assignmentRequired: "AssignmentRequired",
      },
    },
    { additionalProperties: s.json() },
  );
