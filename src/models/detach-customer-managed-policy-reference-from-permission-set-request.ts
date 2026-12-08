import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedPolicyReferenceSchema,
  type CustomerManagedPolicyReference,
} from "./customer-managed-policy-reference.js";

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** The ARN of the PermissionSet. */
  permissionSetArn: string;
  customerManagedPolicyReference: CustomerManagedPolicyReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema: Schema<DetachCustomerManagedPolicyReferenceFromPermissionSetRequest> =
  s.object<DetachCustomerManagedPolicyReferenceFromPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      customerManagedPolicyReference: customerManagedPolicyReferenceSchema,
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        customerManagedPolicyReference: "CustomerManagedPolicyReference",
      },
    },
    { additionalProperties: s.json() },
  );
