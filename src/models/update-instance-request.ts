import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type UpdateInstanceRequest = {
  /** Updates the instance name. */
  name?: string;
  /**
   * The ARN of the instance of IAM Identity Center under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * Enables permission sets for this Identity Center instance. The only accepted value is true .
   * After permission sets are enabled, they cannot be disabled. You can't set
   * EncryptionConfiguration and PermissionSetsEnabled in the same request. To configure both, make
   * two separate UpdateInstance calls. You can make these calls in parallel.
   */
  permissionSetsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceRequestSchema: Schema<UpdateInstanceRequest> = s.object<UpdateInstanceRequest>(
  {
    name: s.optional(s.string()),
    instanceArn: s.string(),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    permissionSetsEnabled: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      instanceArn: "InstanceArn",
      encryptionConfiguration: "EncryptionConfiguration",
      permissionSetsEnabled: "PermissionSetsEnabled",
    },
  },
  { additionalProperties: s.json() },
);
