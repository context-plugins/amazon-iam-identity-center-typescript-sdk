import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  principalTypeVariantKbcdszSchema,
  type PrincipalTypeVariantKbcdsz,
} from "./principal-type-variant-kbcdsz.js";

export type DescribeApplicationAssignmentRequest = {
  /**
   * Specifies the ARN of the application. For more information about ARNs, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services General
   * Reference.
   */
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

export const describeApplicationAssignmentRequestSchema: Schema<DescribeApplicationAssignmentRequest> =
  s.object<DescribeApplicationAssignmentRequest>(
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
