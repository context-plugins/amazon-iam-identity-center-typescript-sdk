import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationAssignmentConfigurationResponse = {
  /**
   * If AssignmentsRequired is true (default value), users don’t have access to the application
   * unless an assignment is created using the CreateApplicationAssignment API. If false, all users
   * have access to the application.
   */
  assignmentRequired: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAssignmentConfigurationResponseSchema: Schema<GetApplicationAssignmentConfigurationResponse> =
  s.object<GetApplicationAssignmentConfigurationResponse>(
    {
      assignmentRequired: s.boolean(),
      _keysMap: {
        assignmentRequired: "AssignmentRequired",
      },
    },
    { additionalProperties: s.json() },
  );
