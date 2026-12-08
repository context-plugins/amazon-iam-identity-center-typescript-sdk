import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";

export type ApplicationAssignment = {
  /** The ARN of the application that has principals assigned. */
  applicationArn: string;
  /** The unique identifier of the principal assigned to the application. */
  principalId: string;
  /** The type of the principal assigned to the application. */
  principalType: PrincipalType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationAssignmentSchema: Schema<ApplicationAssignment> = s.object<ApplicationAssignment>(
  {
    applicationArn: s.string(),
    principalId: s.string(),
    principalType: principalTypeSchema,
    _keysMap: {
      applicationArn: "ApplicationArn",
      principalId: "PrincipalId",
      principalType: "PrincipalType",
    },
  },
  { additionalProperties: s.json() },
);
