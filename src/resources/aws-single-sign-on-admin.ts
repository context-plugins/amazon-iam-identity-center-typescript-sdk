import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAttachManagedPolicyToPermissionSetSchema,
  type XAmzTargetAttachManagedPolicyToPermissionSet,
} from "../models/xamz-target-attach-managed-policy-to-permission-set.js";
import {
  xAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApiSchema,
  type XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi,
} from "../models/xamz-target-aws-single-sign-on-aws-single-sign-on-admin-api.js";
import {
  xAmzTargetCreateAccountAssignmentSchema,
  type XAmzTargetCreateAccountAssignment,
} from "../models/xamz-target-create-account-assignment.js";
import {
  xAmzTargetCreateInstanceAccessControlAttributeConfigurationSchema,
  type XAmzTargetCreateInstanceAccessControlAttributeConfiguration,
} from "../models/xamz-target-create-instance-access-control-attribute-configuration.js";
import {
  xAmzTargetCreatePermissionSetSchema,
  type XAmzTargetCreatePermissionSet,
} from "../models/xamz-target-create-permission-set.js";
import {
  xAmzTargetDeleteAccountAssignmentSchema,
  type XAmzTargetDeleteAccountAssignment,
} from "../models/xamz-target-delete-account-assignment.js";
import {
  xAmzTargetDeleteInlinePolicyFromPermissionSetSchema,
  type XAmzTargetDeleteInlinePolicyFromPermissionSet,
} from "../models/xamz-target-delete-inline-policy-from-permission-set.js";
import {
  xAmzTargetDeleteInstanceAccessControlAttributeConfigurationSchema,
  type XAmzTargetDeleteInstanceAccessControlAttributeConfiguration,
} from "../models/xamz-target-delete-instance-access-control-attribute-configuration.js";
import {
  xAmzTargetDeletePermissionSetSchema,
  type XAmzTargetDeletePermissionSet,
} from "../models/xamz-target-delete-permission-set.js";
import {
  xAmzTargetDeletePermissionsBoundaryFromPermissionSetSchema,
  type XAmzTargetDeletePermissionsBoundaryFromPermissionSet,
} from "../models/xamz-target-delete-permissions-boundary-from-permission-set.js";
import {
  xAmzTargetDescribeAccountAssignmentCreationStatusSchema,
  type XAmzTargetDescribeAccountAssignmentCreationStatus,
} from "../models/xamz-target-describe-account-assignment-creation-status.js";
import {
  xAmzTargetDescribeAccountAssignmentDeletionStatusSchema,
  type XAmzTargetDescribeAccountAssignmentDeletionStatus,
} from "../models/xamz-target-describe-account-assignment-deletion-status.js";
import {
  xAmzTargetDescribeInstanceAccessControlAttributeConfigurationSchema,
  type XAmzTargetDescribeInstanceAccessControlAttributeConfiguration,
} from "../models/xamz-target-describe-instance-access-control-attribute-configuration.js";
import {
  xAmzTargetDescribePermissionSetProvisioningStatusSchema,
  type XAmzTargetDescribePermissionSetProvisioningStatus,
} from "../models/xamz-target-describe-permission-set-provisioning-status.js";
import {
  xAmzTargetDescribePermissionSetSchema,
  type XAmzTargetDescribePermissionSet,
} from "../models/xamz-target-describe-permission-set.js";
import {
  xAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSetSchema,
  type XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet,
} from "../models/xamz-target-detach-customer-managed-policy-reference-from-permission-set.js";
import {
  xAmzTargetDetachManagedPolicyFromPermissionSetSchema,
  type XAmzTargetDetachManagedPolicyFromPermissionSet,
} from "../models/xamz-target-detach-managed-policy-from-permission-set.js";
import {
  xAmzTargetGetInlinePolicyForPermissionSetSchema,
  type XAmzTargetGetInlinePolicyForPermissionSet,
} from "../models/xamz-target-get-inline-policy-for-permission-set.js";
import {
  xAmzTargetGetPermissionsBoundaryForPermissionSetSchema,
  type XAmzTargetGetPermissionsBoundaryForPermissionSet,
} from "../models/xamz-target-get-permissions-boundary-for-permission-set.js";
import {
  xAmzTargetListAccountAssignmentCreationStatusSchema,
  type XAmzTargetListAccountAssignmentCreationStatus,
} from "../models/xamz-target-list-account-assignment-creation-status.js";
import {
  xAmzTargetListAccountAssignmentDeletionStatusSchema,
  type XAmzTargetListAccountAssignmentDeletionStatus,
} from "../models/xamz-target-list-account-assignment-deletion-status.js";
import {
  xAmzTargetListAccountAssignmentsSchema,
  type XAmzTargetListAccountAssignments,
} from "../models/xamz-target-list-account-assignments.js";
import {
  xAmzTargetListAccountsForProvisionedPermissionSetSchema,
  type XAmzTargetListAccountsForProvisionedPermissionSet,
} from "../models/xamz-target-list-accounts-for-provisioned-permission-set.js";
import {
  xAmzTargetListCustomerManagedPolicyReferencesInPermissionSetSchema,
  type XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet,
} from "../models/xamz-target-list-customer-managed-policy-references-in-permission-set.js";
import {
  xAmzTargetListInstancesSchema,
  type XAmzTargetListInstances,
} from "../models/xamz-target-list-instances.js";
import {
  xAmzTargetListManagedPoliciesInPermissionSetSchema,
  type XAmzTargetListManagedPoliciesInPermissionSet,
} from "../models/xamz-target-list-managed-policies-in-permission-set.js";
import {
  xAmzTargetListPermissionSetProvisioningStatusSchema,
  type XAmzTargetListPermissionSetProvisioningStatus,
} from "../models/xamz-target-list-permission-set-provisioning-status.js";
import {
  xAmzTargetListPermissionSetsProvisionedToAccountSchema,
  type XAmzTargetListPermissionSetsProvisionedToAccount,
} from "../models/xamz-target-list-permission-sets-provisioned-to-account.js";
import {
  xAmzTargetListPermissionSetsSchema,
  type XAmzTargetListPermissionSets,
} from "../models/xamz-target-list-permission-sets.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetProvisionPermissionSetSchema,
  type XAmzTargetProvisionPermissionSet,
} from "../models/xamz-target-provision-permission-set.js";
import {
  xAmzTargetPutInlinePolicyToPermissionSetSchema,
  type XAmzTargetPutInlinePolicyToPermissionSet,
} from "../models/xamz-target-put-inline-policy-to-permission-set.js";
import {
  xAmzTargetPutPermissionsBoundaryToPermissionSetSchema,
  type XAmzTargetPutPermissionsBoundaryToPermissionSet,
} from "../models/xamz-target-put-permissions-boundary-to-permission-set.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateInstanceAccessControlAttributeConfigurationSchema,
  type XAmzTargetUpdateInstanceAccessControlAttributeConfiguration,
} from "../models/xamz-target-update-instance-access-control-attribute-configuration.js";
import {
  xAmzTargetUpdatePermissionSetSchema,
  type XAmzTargetUpdatePermissionSet,
} from "../models/xamz-target-update-permission-set.js";
import type { Servers } from "../servers.js";

export class AwsSingleSignOnAdmin {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Customer Managed Policy Reference To Permission Set
   *
   * @remarks
   * Attaches the specified customer managed policy to the specified PermissionSet.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachCustomerManagedPolicyReferenceToPermissionSet(
    request: AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachCustomerManagedPolicyReferenceToPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError,
      },
      options,
    );
  }

  /**
   * Attach Managed Policy To Permission Set
   *
   * @remarks
   * Attaches an Amazon Web Services managed policy ARN to a permission set. If the permission set
   * is already referenced by one or more account assignments, you will need to call
   * ProvisionPermissionSet after this operation. Calling ProvisionPermissionSet applies the
   * corresponding IAM policy updates to all assigned accounts.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachManagedPolicyToPermissionSet(
    request: AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachManagedPolicyToPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAttachManagedPolicyToPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError,
      },
      options,
    );
  }

  /**
   * Create Account Assignment
   *
   * @remarks
   * Assigns access to a principal for a specified Amazon Web Services account using a specified
   * permission set. The term principal here refers to a user or group that is defined in IAM
   * Identity Center. As part of a successful CreateAccountAssignment call, the specified permission
   * set will automatically be provisioned to the account in the form of an IAM policy. That policy
   * is attached to the IAM role created in IAM Identity Center. If the permission set is
   * subsequently updated, the corresponding IAM policies attached to roles in your accounts will
   * not be updated automatically. In this case, you must call ProvisionPermissionSet to make these
   * updates. After a successful response, call DescribeAccountAssignmentCreationStatus to describe
   * the status of an assignment creation request.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.CreateAccountAssignmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAccountAssignment(
    request: AwsSingleSignOnAdmin.CreateAccountAssignmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.CreateAccountAssignmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAccountAssignment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateAccountAssignmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.CreateAccountAssignmentError,
      },
      options,
    );
  }

  /**
   * Create Instance Access Control Attribute Configuration
   *
   * @remarks
   * Enables the attributes-based access control (ABAC) feature for the specified IAM Identity
   * Center instance. You can also specify new attributes to add to your ABAC configuration during
   * the enabling process. For more information about ABAC, see Attribute-Based Access Control in
   * the IAM Identity Center User Guide. After a successful response, call
   * DescribeInstanceAccessControlAttributeConfiguration to validate that
   * InstanceAccessControlAttributeConfiguration was created.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstanceAccessControlAttributeConfiguration(
    request: AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstanceAccessControlAttributeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateInstanceAccessControlAttributeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Permission Set
   *
   * @remarks
   * Creates a permission set within a specified IAM Identity Center instance. To grant users and
   * groups access to Amazon Web Services account resources, use CreateAccountAssignment .
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.CreatePermissionSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPermissionSet(
    request: AwsSingleSignOnAdmin.CreatePermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.CreatePermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreatePermissionSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.CreatePermissionSetError,
      },
      options,
    );
  }

  /**
   * Delete Account Assignment
   *
   * @remarks
   * Deletes a principal's access from a specified Amazon Web Services account using a specified
   * permission set. After a successful response, call DescribeAccountAssignmentDeletionStatus to
   * describe the status of an assignment deletion request.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DeleteAccountAssignmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccountAssignment(
    request: AwsSingleSignOnAdmin.DeleteAccountAssignmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteAccountAssignmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAccountAssignment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteAccountAssignmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DeleteAccountAssignmentError,
      },
      options,
    );
  }

  /**
   * Delete Inline Policy From Permission Set
   *
   * @remarks
   * Deletes the inline policy from a specified permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInlinePolicyFromPermissionSet(
    request: AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInlinePolicyFromPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteInlinePolicyFromPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError,
      },
      options,
    );
  }

  /**
   * Delete Instance Access Control Attribute Configuration
   *
   * @remarks
   * Disables the attributes-based access control (ABAC) feature for the specified IAM Identity
   * Center instance and deletes all of the attribute mappings that have been configured. Once
   * deleted, any attributes that are received from an identity source and any custom attributes you
   * have previously configured will not be passed. For more information about ABAC, see
   * Attribute-Based Access Control in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInstanceAccessControlAttributeConfiguration(
    request: AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstanceAccessControlAttributeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteInstanceAccessControlAttributeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Permission Set
   *
   * @remarks
   * Deletes the specified permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DeletePermissionSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePermissionSet(
    request: AwsSingleSignOnAdmin.DeletePermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DeletePermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeletePermissionSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DeletePermissionSetError,
      },
      options,
    );
  }

  /**
   * Delete Permissions Boundary From Permission Set
   *
   * @remarks
   * Deletes the permissions boundary from a specified PermissionSet.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePermissionsBoundaryFromPermissionSet(
    request: AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePermissionsBoundaryFromPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePermissionsBoundaryFromPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError,
      },
      options,
    );
  }

  /**
   * Describe Account Assignment Creation Status
   *
   * @remarks
   * Describes the status of the assignment creation request.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountAssignmentCreationStatus(
    request: AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAccountAssignmentCreationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAccountAssignmentCreationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError,
      },
      options,
    );
  }

  /**
   * Describe Account Assignment Deletion Status
   *
   * @remarks
   * Describes the status of the assignment deletion request.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountAssignmentDeletionStatus(
    request: AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAccountAssignmentDeletionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAccountAssignmentDeletionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError,
      },
      options,
    );
  }

  /**
   * Describe Instance Access Control Attribute Configuration
   *
   * @remarks
   * Returns the list of IAM Identity Center identity store attributes that have been configured to
   * work with attributes-based access control (ABAC) for the specified IAM Identity Center
   * instance. This will not return attributes configured and sent by an external identity provider.
   * For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInstanceAccessControlAttributeConfiguration(
    request: AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInstanceAccessControlAttributeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeInstanceAccessControlAttributeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Permission Set
   *
   * @remarks
   * Gets the details of the permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DescribePermissionSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePermissionSet(
    request: AwsSingleSignOnAdmin.DescribePermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribePermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribePermissionSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DescribePermissionSetError,
      },
      options,
    );
  }

  /**
   * Describe Permission Set Provisioning Status
   *
   * @remarks
   * Describes the status for the given permission set provisioning request.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePermissionSetProvisioningStatus(
    request: AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePermissionSetProvisioningStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePermissionSetProvisioningStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError,
      },
      options,
    );
  }

  /**
   * Detach Customer Managed Policy Reference From Permission Set
   *
   * @remarks
   * Detaches the specified customer managed policy from the specified PermissionSet.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachCustomerManagedPolicyReferenceFromPermissionSet(
    request: AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachCustomerManagedPolicyReferenceFromPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError,
      },
      options,
    );
  }

  /**
   * Detach Managed Policy From Permission Set
   *
   * @remarks
   * Detaches the attached Amazon Web Services managed policy ARN from the specified permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachManagedPolicyFromPermissionSet(
    request: AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachManagedPolicyFromPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachManagedPolicyFromPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError,
      },
      options,
    );
  }

  /**
   * Get Inline Policy For Permission Set
   *
   * @remarks
   * Obtains the inline policy assigned to the permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInlinePolicyForPermissionSet(
    request: AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInlinePolicyForPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetInlinePolicyForPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError,
      },
      options,
    );
  }

  /**
   * Get Permissions Boundary For Permission Set
   *
   * @remarks
   * Obtains the permissions boundary for a specified PermissionSet.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPermissionsBoundaryForPermissionSet(
    request: AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPermissionsBoundaryForPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPermissionsBoundaryForPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError,
      },
      options,
    );
  }

  /**
   * List Account Assignment Creation Status
   *
   * @remarks
   * Lists the status of the Amazon Web Services account assignment creation requests for a
   * specified IAM Identity Center instance.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountAssignmentCreationStatus(
    request: AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountAssignmentCreationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAccountAssignmentCreationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError,
      },
      options,
    );
  }

  /**
   * List Account Assignment Deletion Status
   *
   * @remarks
   * Lists the status of the Amazon Web Services account assignment deletion requests for a
   * specified IAM Identity Center instance.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountAssignmentDeletionStatus(
    request: AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountAssignmentDeletionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAccountAssignmentDeletionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError,
      },
      options,
    );
  }

  /**
   * List Account Assignments
   *
   * @remarks
   * Lists the assignee of the specified Amazon Web Services account with the specified permission
   * set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListAccountAssignmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountAssignments(
    request: AwsSingleSignOnAdmin.ListAccountAssignmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountAssignments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAccountAssignmentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListAccountAssignmentsError,
      },
      options,
    );
  }

  /**
   * List Accounts For Provisioned Permission Set
   *
   * @remarks
   * Lists all the Amazon Web Services accounts where the specified permission set is provisioned.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountsForProvisionedPermissionSet(
    request: AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountsForProvisionedPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAccountsForProvisionedPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError,
      },
      options,
    );
  }

  /**
   * List Customer Managed Policy References In Permission Set
   *
   * @remarks
   * Lists all customer managed policies attached to a specified PermissionSet.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCustomerManagedPolicyReferencesInPermissionSet(
    request: AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCustomerManagedPolicyReferencesInPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCustomerManagedPolicyReferencesInPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @remarks
   * Lists the details of the organization and account instances of IAM Identity Center that were
   * created in or visible to the account calling this API.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstances(
    request: AwsSingleSignOnAdmin.ListInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListInstancesError,
      },
      options,
    );
  }

  /**
   * List Managed Policies In Permission Set
   *
   * @remarks
   * Lists the Amazon Web Services managed policy that is attached to a specified permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listManagedPoliciesInPermissionSet(
    request: AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListManagedPoliciesInPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListManagedPoliciesInPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError,
      },
      options,
    );
  }

  /**
   * List Permission Set Provisioning Status
   *
   * @remarks
   * Lists the status of the permission set provisioning requests for a specified IAM Identity
   * Center instance.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPermissionSetProvisioningStatus(
    request: AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPermissionSetProvisioningStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPermissionSetProvisioningStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError,
      },
      options,
    );
  }

  /**
   * List Permission Sets
   *
   * @remarks
   * Lists the PermissionSets in an IAM Identity Center instance.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListPermissionSetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPermissionSets(
    request: AwsSingleSignOnAdmin.ListPermissionSetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPermissionSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPermissionSetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListPermissionSetsError,
      },
      options,
    );
  }

  /**
   * List Permission Sets Provisioned To Account
   *
   * @remarks
   * Lists all the permission sets that are provisioned to a specified Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPermissionSetsProvisionedToAccount(
    request: AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPermissionSetsProvisionedToAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPermissionSetsProvisionedToAccountSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags that are attached to a specified resource.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ListTagsForResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AwsSingleSignOnAdmin.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Provision Permission Set
   *
   * @remarks
   * The process by which a specified permission set is provisioned to the specified target.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.ProvisionPermissionSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  provisionPermissionSet(
    request: AwsSingleSignOnAdmin.ProvisionPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.ProvisionPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ProvisionPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetProvisionPermissionSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.ProvisionPermissionSetError,
      },
      options,
    );
  }

  /**
   * Put Inline Policy To Permission Set
   *
   * @remarks
   * Attaches an inline policy to a permission set. If the permission set is already referenced by
   * one or more account assignments, you will need to call ProvisionPermissionSet after this action
   * to apply the corresponding IAM policy updates to all assigned accounts.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putInlinePolicyToPermissionSet(
    request: AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutInlinePolicyToPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutInlinePolicyToPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError,
      },
      options,
    );
  }

  /**
   * Put Permissions Boundary To Permission Set
   *
   * @remarks
   * Attaches an Amazon Web Services managed or customer managed policy to the specified
   * PermissionSet as a permissions boundary.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPermissionsBoundaryToPermissionSet(
    request: AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPermissionsBoundaryToPermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutPermissionsBoundaryToPermissionSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates a set of tags with a specified resource.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.TagResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AwsSingleSignOnAdmin.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Disassociates a set of tags from a specified resource.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.UntagResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AwsSingleSignOnAdmin.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Instance Access Control Attribute Configuration
   *
   * @remarks
   * Updates the IAM Identity Center identity store attributes that you can use with the IAM
   * Identity Center instance for attributes-based access control (ABAC). When using an external
   * identity provider as an identity source, you can pass attributes through the SAML assertion as
   * an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML
   * assertion passes any of these attributes, IAM Identity Center replaces the attribute value with
   * the value from the IAM Identity Center identity store. For more information about ABAC, see
   * Attribute-Based Access Control in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInstanceAccessControlAttributeConfiguration(
    request: AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateInstanceAccessControlAttributeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateInstanceAccessControlAttributeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Permission Set
   *
   * @remarks
   * Updates an existing permission set.
   *
   * @returns Success
   *
   * @throws {@link AwsSingleSignOnAdmin.UpdatePermissionSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePermissionSet(
    request: AwsSingleSignOnAdmin.UpdatePermissionSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSingleSignOnAdmin.UpdatePermissionSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePermissionSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePermissionSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSingleSignOnAdmin.UpdatePermissionSetError,
      },
      options,
    );
  }
}

export namespace AwsSingleSignOnAdmin {
  export type AttachCustomerManagedPolicyReferenceToPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi;
  };

  export class AttachCustomerManagedPolicyReferenceToPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachCustomerManagedPolicyReferenceToPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AttachManagedPolicyToPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetAttachManagedPolicyToPermissionSet;
  };

  export class AttachManagedPolicyToPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachManagedPolicyToPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateAccountAssignmentRequestParams = {
    xAmzTarget: XAmzTargetCreateAccountAssignment;
  };

  export class CreateAccountAssignmentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccountAssignmentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstanceAccessControlAttributeConfigurationRequestParams = {
    xAmzTarget: XAmzTargetCreateInstanceAccessControlAttributeConfiguration;
  };

  export class CreateInstanceAccessControlAttributeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceAccessControlAttributeConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePermissionSetRequestParams = {
    xAmzTarget: XAmzTargetCreatePermissionSet;
  };

  export class CreatePermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAccountAssignmentRequestParams = {
    xAmzTarget: XAmzTargetDeleteAccountAssignment;
  };

  export class DeleteAccountAssignmentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountAssignmentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInlinePolicyFromPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDeleteInlinePolicyFromPermissionSet;
  };

  export class DeleteInlinePolicyFromPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInlinePolicyFromPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceAccessControlAttributeConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteInstanceAccessControlAttributeConfiguration;
  };

  export class DeleteInstanceAccessControlAttributeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceAccessControlAttributeConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDeletePermissionSet;
  };

  export class DeletePermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePermissionsBoundaryFromPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDeletePermissionsBoundaryFromPermissionSet;
  };

  export class DeletePermissionsBoundaryFromPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePermissionsBoundaryFromPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountAssignmentCreationStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeAccountAssignmentCreationStatus;
  };

  export class DescribeAccountAssignmentCreationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountAssignmentCreationStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountAssignmentDeletionStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeAccountAssignmentDeletionStatus;
  };

  export class DescribeAccountAssignmentDeletionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountAssignmentDeletionStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstanceAccessControlAttributeConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeInstanceAccessControlAttributeConfiguration;
  };

  export class DescribeInstanceAccessControlAttributeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceAccessControlAttributeConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDescribePermissionSet;
  };

  export class DescribePermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePermissionSetProvisioningStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribePermissionSetProvisioningStatus;
  };

  export class DescribePermissionSetProvisioningStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePermissionSetProvisioningStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet;
  };

  export class DetachCustomerManagedPolicyReferenceFromPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachCustomerManagedPolicyReferenceFromPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetachManagedPolicyFromPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetDetachManagedPolicyFromPermissionSet;
  };

  export class DetachManagedPolicyFromPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachManagedPolicyFromPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetInlinePolicyForPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetGetInlinePolicyForPermissionSet;
  };

  export class GetInlinePolicyForPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInlinePolicyForPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPermissionsBoundaryForPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetGetPermissionsBoundaryForPermissionSet;
  };

  export class GetPermissionsBoundaryForPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPermissionsBoundaryForPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountAssignmentCreationStatusRequestParams = {
    xAmzTarget: XAmzTargetListAccountAssignmentCreationStatus;
  };

  export class ListAccountAssignmentCreationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAssignmentCreationStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountAssignmentDeletionStatusRequestParams = {
    xAmzTarget: XAmzTargetListAccountAssignmentDeletionStatus;
  };

  export class ListAccountAssignmentDeletionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAssignmentDeletionStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountAssignmentsRequestParams = {
    xAmzTarget: XAmzTargetListAccountAssignments;
  };

  export class ListAccountAssignmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAssignmentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountsForProvisionedPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetListAccountsForProvisionedPermissionSet;
  };

  export class ListAccountsForProvisionedPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountsForProvisionedPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCustomerManagedPolicyReferencesInPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet;
  };

  export class ListCustomerManagedPolicyReferencesInPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomerManagedPolicyReferencesInPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstancesRequestParams = {
    xAmzTarget: XAmzTargetListInstances;
  };

  export class ListInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstancesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListManagedPoliciesInPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetListManagedPoliciesInPermissionSet;
  };

  export class ListManagedPoliciesInPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedPoliciesInPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPermissionSetProvisioningStatusRequestParams = {
    xAmzTarget: XAmzTargetListPermissionSetProvisioningStatus;
  };

  export class ListPermissionSetProvisioningStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPermissionSetProvisioningStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPermissionSetsRequestParams = {
    xAmzTarget: XAmzTargetListPermissionSets;
  };

  export class ListPermissionSetsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPermissionSetsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPermissionSetsProvisionedToAccountRequestParams = {
    xAmzTarget: XAmzTargetListPermissionSetsProvisionedToAccount;
  };

  export class ListPermissionSetsProvisionedToAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPermissionSetsProvisionedToAccountError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ProvisionPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetProvisionPermissionSet;
  };

  export class ProvisionPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProvisionPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutInlinePolicyToPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetPutInlinePolicyToPermissionSet;
  };

  export class PutInlinePolicyToPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutInlinePolicyToPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPermissionsBoundaryToPermissionSetRequestParams = {
    xAmzTarget: XAmzTargetPutPermissionsBoundaryToPermissionSet;
  };

  export class PutPermissionsBoundaryToPermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPermissionsBoundaryToPermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInstanceAccessControlAttributeConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateInstanceAccessControlAttributeConfiguration;
  };

  export class UpdateInstanceAccessControlAttributeConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceAccessControlAttributeConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePermissionSetRequestParams = {
    xAmzTarget: XAmzTargetUpdatePermissionSet;
  };

  export class UpdatePermissionSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePermissionSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
