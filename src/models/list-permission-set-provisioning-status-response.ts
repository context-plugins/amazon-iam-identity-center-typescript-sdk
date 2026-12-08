import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  permissionSetProvisioningStatusMetadataSchema,
  type PermissionSetProvisioningStatusMetadata,
} from "./permission-set-provisioning-status-metadata.js";

export type ListPermissionSetProvisioningStatusResponse = {
  /** The status object for the permission set provisioning operation. */
  permissionSetsProvisioningStatus?: PermissionSetProvisioningStatusMetadata[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPermissionSetProvisioningStatusResponseSchema: Schema<ListPermissionSetProvisioningStatusResponse> =
  s.object<ListPermissionSetProvisioningStatusResponse>(
    {
      permissionSetsProvisioningStatus: s.optional(
        s.array(s.lazy(() => permissionSetProvisioningStatusMetadataSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        permissionSetsProvisioningStatus: "PermissionSetsProvisioningStatus",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
