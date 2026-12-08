import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  principalTypeVariantKbcdszSchema,
  type PrincipalTypeVariantKbcdsz,
} from "./principal-type-variant-kbcdsz.js";

export type CreateApplicationAssignmentRequest = {
  /** The ARN of the application for which the assignment is created. */
  applicationArn: string;
  /**
   * An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are
   * GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about
   * PrincipalIds in IAM Identity Center, see the IAM Identity Center Identity Store API Reference.
   */
  principalId: string;
  /** The entity type for which the assignment will be created. */
  principalType: PrincipalTypeVariantKbcdsz;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationAssignmentRequestSchema: Schema<CreateApplicationAssignmentRequest> =
  s.object<CreateApplicationAssignmentRequest>(
    {
      applicationArn: s.string(),
      principalId: s.string(),
      principalType: principalTypeVariantKbcdszSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        principalId: "PrincipalId",
        principalType: "PrincipalType",
      },
    },
    { additionalProperties: s.json() },
  );
