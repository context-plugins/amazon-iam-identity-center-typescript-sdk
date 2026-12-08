import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionsBoundarySchema, type PermissionsBoundary } from "./permissions-boundary.js";

export type PutPermissionsBoundaryToPermissionSetRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** The ARN of the PermissionSet. */
  permissionSetArn: string;
  permissionsBoundary: PermissionsBoundary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPermissionsBoundaryToPermissionSetRequestSchema: Schema<PutPermissionsBoundaryToPermissionSetRequest> =
  s.object<PutPermissionsBoundaryToPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      permissionsBoundary: permissionsBoundarySchema,
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        permissionsBoundary: "PermissionsBoundary",
      },
    },
    { additionalProperties: s.json() },
  );
