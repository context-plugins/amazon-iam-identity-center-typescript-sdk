import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  principalTypeVariantKbcdszSchema,
  type PrincipalTypeVariantKbcdsz,
} from "./principal-type-variant-kbcdsz.js";

export type CreateAccountAssignmentRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** TargetID is an Amazon Web Services account identifier, (For example, 123456789012). */
  targetId: string;
  /** The entity type for which the assignment will be created. @default "AWS_ACCOUNT" */
  targetType?: "AWS_ACCOUNT";
  /** The ARN of the permission set that the admin wants to grant the principal access to. */
  permissionSetArn: string;
  /** The entity type for which the assignment will be created. */
  principalType: PrincipalTypeVariantKbcdsz;
  /**
   * An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are
   * GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about
   * PrincipalIds in IAM Identity Center, see the IAM Identity Center Identity Store API Reference.
   */
  principalId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccountAssignmentRequestSchema: Schema<CreateAccountAssignmentRequest> =
  s.object<CreateAccountAssignmentRequest>(
    {
      instanceArn: s.string(),
      targetId: s.string(),
      targetType: s.defaulted(s.literal("AWS_ACCOUNT"), "AWS_ACCOUNT"),
      permissionSetArn: s.string(),
      principalType: principalTypeVariantKbcdszSchema,
      principalId: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        targetId: "TargetId",
        targetType: "TargetType",
        permissionSetArn: "PermissionSetArn",
        principalType: "PrincipalType",
        principalId: "PrincipalId",
      },
    },
    { additionalProperties: s.json() },
  );
