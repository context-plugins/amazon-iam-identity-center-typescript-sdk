import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachedManagedPolicySchema, type AttachedManagedPolicy } from "./attached-managed-policy.js";

export type ListManagedPoliciesInPermissionSetResponse = {
  /** An array of the AttachedManagedPolicy data type object. */
  attachedManagedPolicies?: AttachedManagedPolicy[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedPoliciesInPermissionSetResponseSchema: Schema<ListManagedPoliciesInPermissionSetResponse> =
  s.object<ListManagedPoliciesInPermissionSetResponse>(
    {
      attachedManagedPolicies: s.optional(s.array(s.lazy(() => attachedManagedPolicySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attachedManagedPolicies: "AttachedManagedPolicies",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
