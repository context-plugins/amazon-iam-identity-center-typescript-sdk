import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionConfigurationDetailsSchema,
  type EncryptionConfigurationDetails,
} from "./encryption-configuration-details.js";
import { regionMetadataSchema, type RegionMetadata } from "./region-metadata.js";
import {
  statusAwsSingleSignOnInstanceApiSchema,
  type StatusAwsSingleSignOnInstanceApi,
} from "./status-aws-single-sign-on-instance-api.js";

export type DescribeInstanceResponse = {
  /**
   * The ARN of the instance of IAM Identity Center under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn?: string;
  /**
   * The identifier of the identity store that is connected to the instance of IAM Identity Center.
   */
  identityStoreId?: string;
  /** The ARN of the identity store that is connected to the instance of IAM Identity Center. */
  identityStoreArn?: string;
  /** The identifier of the Amazon Web Services account for which the instance was created. */
  ownerAccountId?: string;
  /** Specifies the instance name. */
  name?: string;
  /** The date the instance was created. */
  createdDate?: Date;
  /** The status of the instance. */
  status?: StatusAwsSingleSignOnInstanceApi;
  /**
   * Provides additional context about the current status of the IAM Identity Center instance. This
   * field is particularly useful when an instance is in a non-ACTIVE state, such as CREATE_FAILED.
   * When an instance fails to create or update, this field contains information about the cause,
   * which may include issues with KMS key configuration, permission problems with the specified KMS
   * key, or service-related errors.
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
  encryptionConfigurationDetails?: EncryptionConfigurationDetails;
  /** Indicates whether permission sets are enabled for this Identity Center instance. */
  permissionSetsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceResponseSchema: Schema<DescribeInstanceResponse> =
  s.object<DescribeInstanceResponse>(
    {
      instanceArn: s.optional(s.string()),
      identityStoreId: s.optional(s.string()),
      identityStoreArn: s.optional(s.string()),
      ownerAccountId: s.optional(s.string()),
      name: s.optional(s.string()),
      createdDate: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAwsSingleSignOnInstanceApiSchema)),
      statusReason: s.optional(s.string()),
      primaryRegion: s.optional(s.string()),
      regions: s.optional(s.array(s.lazy(() => regionMetadataSchema))),
      encryptionConfigurationDetails: s.optional(s.lazy(() => encryptionConfigurationDetailsSchema)),
      permissionSetsEnabled: s.optional(s.boolean()),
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
        encryptionConfigurationDetails: "EncryptionConfigurationDetails",
        permissionSetsEnabled: "PermissionSetsEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
