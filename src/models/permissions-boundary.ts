import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedPolicyReferenceSchema,
  type CustomerManagedPolicyReference,
} from "./customer-managed-policy-reference.js";

export type PermissionsBoundary = {
  customerManagedPolicyReference?: CustomerManagedPolicyReference;
  /**
   * The Amazon Web Services managed policy ARN that you want to attach to a permission set as a
   * permissions boundary.
   */
  managedPolicyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionsBoundarySchema: Schema<PermissionsBoundary> = s.object<PermissionsBoundary>(
  {
    customerManagedPolicyReference: s.optional(s.lazy(() => customerManagedPolicyReferenceSchema)),
    managedPolicyArn: s.optional(s.string()),
    _keysMap: {
      customerManagedPolicyReference: "CustomerManagedPolicyReference",
      managedPolicyArn: "ManagedPolicyArn",
    },
  },
  { additionalProperties: s.json() },
);
