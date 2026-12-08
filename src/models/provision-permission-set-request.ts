import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTypeProvisionPermissionSetRequestSchema,
  type TargetTypeProvisionPermissionSetRequest,
} from "./target-type-provision-permission-set-request.js";

export type ProvisionPermissionSetRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The ARN of the permission set. */
  permissionSetArn: string;
  /** TargetID is an Amazon Web Services account identifier, (For example, 123456789012). */
  targetId?: string;
  /** The entity type for which the assignment will be created. */
  targetType: TargetTypeProvisionPermissionSetRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionPermissionSetRequestSchema: Schema<ProvisionPermissionSetRequest> =
  s.object<ProvisionPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      targetId: s.optional(s.string()),
      targetType: targetTypeProvisionPermissionSetRequestSchema,
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        targetId: "TargetId",
        targetType: "TargetType",
      },
    },
    { additionalProperties: s.json() },
  );
