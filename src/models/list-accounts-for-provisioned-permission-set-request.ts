import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisioningStatusSchema, type ProvisioningStatus } from "./provisioning-status.js";

export type ListAccountsForProvisionedPermissionSetRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /**
   * The ARN of the PermissionSet from which the associated Amazon Web Services accounts will be
   * listed.
   */
  permissionSetArn: string;
  /** The permission set provisioning status for an Amazon Web Services account. */
  provisioningStatus?: ProvisioningStatus;
  /** The maximum number of results to display for the PermissionSet. */
  maxResults?: number;
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountsForProvisionedPermissionSetRequestSchema: Schema<ListAccountsForProvisionedPermissionSetRequest> =
  s.object<ListAccountsForProvisionedPermissionSetRequest>(
    {
      instanceArn: s.string(),
      permissionSetArn: s.string(),
      provisioningStatus: s.optional(s.lazy(() => provisioningStatusSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceArn: "InstanceArn",
        permissionSetArn: "PermissionSetArn",
        provisioningStatus: "ProvisioningStatus",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
