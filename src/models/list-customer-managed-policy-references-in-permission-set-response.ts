import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedPolicyReferenceSchema,
  type CustomerManagedPolicyReference,
} from "./customer-managed-policy-reference.js";

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = {
  /**
   * Specifies the names and paths of the customer managed policies that you have attached to your
   * permission set.
   */
  customerManagedPolicyReferences?: CustomerManagedPolicyReference[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomerManagedPolicyReferencesInPermissionSetResponseSchema: Schema<ListCustomerManagedPolicyReferencesInPermissionSetResponse> =
  s.object<ListCustomerManagedPolicyReferencesInPermissionSetResponse>(
    {
      customerManagedPolicyReferences: s.optional(
        s.array(s.lazy(() => customerManagedPolicyReferenceSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        customerManagedPolicyReferences: "CustomerManagedPolicyReferences",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
