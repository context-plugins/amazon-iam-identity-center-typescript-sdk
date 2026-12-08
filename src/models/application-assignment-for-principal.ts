import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";

export type ApplicationAssignmentForPrincipal = {
  /** The ARN of the application to which the specified principal is assigned. */
  applicationArn?: string;
  /** The unique identifier of the principal assigned to the application. */
  principalId?: string;
  /** The type of the principal assigned to the application. */
  principalType?: PrincipalType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationAssignmentForPrincipalSchema: Schema<ApplicationAssignmentForPrincipal> =
  s.object<ApplicationAssignmentForPrincipal>(
    {
      applicationArn: s.optional(s.string()),
      principalId: s.optional(s.string()),
      principalType: s.optional(s.lazy(() => principalTypeSchema)),
      _keysMap: {
        applicationArn: "ApplicationArn",
        principalId: "PrincipalId",
        principalType: "PrincipalType",
      },
    },
    { additionalProperties: s.json() },
  );
