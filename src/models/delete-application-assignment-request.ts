import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  principalTypeDeleteApplicationAssignmentRequestSchema,
  type PrincipalTypeDeleteApplicationAssignmentRequest,
} from "./principal-type-delete-application-assignment-request.js";

export type DeleteApplicationAssignmentRequest = {
  /** Specifies the ARN of the application. */
  applicationArn: string;
  /**
   * An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are
   * GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about
   * PrincipalIds in IAM Identity Center, see the IAM Identity Center Identity Store API Reference.
   */
  principalId: string;
  /** The entity type for which the assignment will be deleted. */
  principalType: PrincipalTypeDeleteApplicationAssignmentRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationAssignmentRequestSchema: Schema<DeleteApplicationAssignmentRequest> =
  s.object<DeleteApplicationAssignmentRequest>(
    {
      applicationArn: s.string(),
      principalId: s.string(),
      principalType: principalTypeDeleteApplicationAssignmentRequestSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        principalId: "PrincipalId",
        principalType: "PrincipalType",
      },
    },
    { additionalProperties: s.json() },
  );
