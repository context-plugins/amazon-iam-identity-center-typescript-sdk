import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionMetadataSchema, type RegionMetadata } from "./region-metadata.js";
import { statusInstanceMetadataSchema, type StatusInstanceMetadata } from "./status-instance-metadata.js";

export type InstanceMetadata = {
  /**
   * The ARN of the Identity Center instance under which the operation will be executed. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn?: string;
  /** The identifier of the identity store that is connected to the Identity Center instance. */
  identityStoreId?: string;
  /** The ARN of the identity store that is connected to the Identity Center instance. */
  identityStoreArn?: string;
  /** The Amazon Web Services account ID number of the owner of the Identity Center instance. */
  ownerAccountId?: string;
  /** The name of the Identity Center instance. */
  name?: string;
  /** The date and time that the Identity Center instance was created. */
  createdDate?: Date;
  /** The current status of this Identity Center instance. */
  status?: StatusInstanceMetadata;
  /**
   * Provides additional context about the current status of the IAM Identity Center instance. This
   * field is particularly useful when an instance is in a non-ACTIVE state, such as CREATE_FAILED.
   * When an instance creation fails, this field contains information about the cause, which may
   * include issues with KMS key configuration or insufficient permissions.
   */
  statusReason?: string;
  /**
   * The primary Region where the IAM Identity Center instance was originally enabled. The primary
   * Region cannot be removed.
   */
  primaryRegion?: string;
  /**
   * The list of Regions enabled in the IAM Identity Center instance, including Regions with ACTIVE,
   * ADDING, or REMOVING status.
   */
  regions?: RegionMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataSchema: Schema<InstanceMetadata> = s.object<InstanceMetadata>(
  {
    instanceArn: s.optional(s.string()),
    identityStoreId: s.optional(s.string()),
    identityStoreArn: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    name: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusInstanceMetadataSchema)),
    statusReason: s.optional(s.string()),
    primaryRegion: s.optional(s.string()),
    regions: s.optional(s.array(s.lazy(() => regionMetadataSchema))),
    _keysMap: {
      instanceArn: "InstanceArn",
      identityStoreId: "IdentityStoreId",
      identityStoreArn: "IdentityStoreArn",
      ownerAccountId: "OwnerAccountId",
      name: "Name",
      createdDate: "CreatedDate",
      status: "Status",
      statusReason: "StatusReason",
      primaryRegion: "PrimaryRegion",
      regions: "Regions",
    },
  },
  { additionalProperties: s.json() },
);
