import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApiSchema,
  type XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi,
} from "../models/xamz-target-aws-single-sign-on-aws-sso-identity-store-api.js";
import {
  xAmzTargetCreateGroupMembershipSchema,
  type XAmzTargetCreateGroupMembership,
} from "../models/xamz-target-create-group-membership.js";
import {
  xAmzTargetCreateGroupSchema,
  type XAmzTargetCreateGroup,
} from "../models/xamz-target-create-group.js";
import { xAmzTargetCreateUserSchema, type XAmzTargetCreateUser } from "../models/xamz-target-create-user.js";
import {
  xAmzTargetDeleteGroupMembershipSchema,
  type XAmzTargetDeleteGroupMembership,
} from "../models/xamz-target-delete-group-membership.js";
import {
  xAmzTargetDeleteGroupSchema,
  type XAmzTargetDeleteGroup,
} from "../models/xamz-target-delete-group.js";
import { xAmzTargetDeleteUserSchema, type XAmzTargetDeleteUser } from "../models/xamz-target-delete-user.js";
import {
  xAmzTargetDescribeGroupMembershipSchema,
  type XAmzTargetDescribeGroupMembership,
} from "../models/xamz-target-describe-group-membership.js";
import {
  xAmzTargetDescribeGroupSchema,
  type XAmzTargetDescribeGroup,
} from "../models/xamz-target-describe-group.js";
import {
  xAmzTargetDescribeUserSchema,
  type XAmzTargetDescribeUser,
} from "../models/xamz-target-describe-user.js";
import { xAmzTargetGetGroupIdSchema, type XAmzTargetGetGroupId } from "../models/xamz-target-get-group-id.js";
import {
  xAmzTargetGetGroupMembershipIdSchema,
  type XAmzTargetGetGroupMembershipId,
} from "../models/xamz-target-get-group-membership-id.js";
import { xAmzTargetGetUserIdSchema, type XAmzTargetGetUserId } from "../models/xamz-target-get-user-id.js";
import {
  xAmzTargetListGroupMembershipsForMemberSchema,
  type XAmzTargetListGroupMembershipsForMember,
} from "../models/xamz-target-list-group-memberships-for-member.js";
import {
  xAmzTargetListGroupMembershipsSchema,
  type XAmzTargetListGroupMemberships,
} from "../models/xamz-target-list-group-memberships.js";
import { xAmzTargetListGroupsSchema, type XAmzTargetListGroups } from "../models/xamz-target-list-groups.js";
import { xAmzTargetListUsersSchema, type XAmzTargetListUsers } from "../models/xamz-target-list-users.js";
import {
  xAmzTargetUpdateGroupSchema,
  type XAmzTargetUpdateGroup,
} from "../models/xamz-target-update-group.js";
import { xAmzTargetUpdateUserSchema, type XAmzTargetUpdateUser } from "../models/xamz-target-update-user.js";
import type { Servers } from "../servers.js";

export class AwsSsoIdentityStore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a group within the specified identity store.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.CreateGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroup(
    request: AwsSsoIdentityStore.CreateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#CreateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Create Group Membership
   *
   * @remarks
   * Creates a relationship between a member and a group. The following identifiers must be
   * specified: GroupId, IdentityStoreId, and MemberId.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.CreateGroupMembershipError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroupMembership(
    request: AwsSsoIdentityStore.CreateGroupMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.CreateGroupMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#CreateGroupMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGroupMembershipSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.CreateGroupMembershipError,
      },
      options,
    );
  }

  /**
   * Create User
   *
   * @remarks
   * Creates a user within the specified identity store.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.CreateUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createUser(
    request: AwsSsoIdentityStore.CreateUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.CreateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#CreateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.CreateUserError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Delete a group within an identity store given GroupId.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DeleteGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroup(
    request: AwsSsoIdentityStore.DeleteGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DeleteGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Delete Group Membership
   *
   * @remarks
   * Delete a membership within a group given MembershipId.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DeleteGroupMembershipError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroupMembership(
    request: AwsSsoIdentityStore.DeleteGroupMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DeleteGroupMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DeleteGroupMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGroupMembershipSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DeleteGroupMembershipError,
      },
      options,
    );
  }

  /**
   * Delete User
   *
   * @remarks
   * Deletes a user within an identity store given UserId.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DeleteUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteUser(
    request: AwsSsoIdentityStore.DeleteUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DeleteUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Describe Group
   *
   * @remarks
   * Retrieves the group metadata and attributes from GroupId in an identity store. If you have
   * access to a member account, you can use this API operation from the member account. For more
   * information, see Limiting access to the identity store from member accounts in the IAM Identity
   * Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DescribeGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGroup(
    request: AwsSsoIdentityStore.DescribeGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DescribeGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DescribeGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DescribeGroupError,
      },
      options,
    );
  }

  /**
   * Describe Group Membership
   *
   * @remarks
   * Retrieves membership metadata and attributes from MembershipId in an identity store. If you
   * have access to a member account, you can use this API operation from the member account. For
   * more information, see Limiting access to the identity store from member accounts in the IAM
   * Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DescribeGroupMembershipError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGroupMembership(
    request: AwsSsoIdentityStore.DescribeGroupMembershipRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DescribeGroupMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DescribeGroupMembership"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGroupMembershipSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DescribeGroupMembershipError,
      },
      options,
    );
  }

  /**
   * Describe User
   *
   * @remarks
   * Retrieves the user metadata and attributes from the UserId in an identity store. If you have
   * access to a member account, you can use this API operation from the member account. For more
   * information, see Limiting access to the identity store from member accounts in the IAM Identity
   * Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.DescribeUserError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeUser(
    request: AwsSsoIdentityStore.DescribeUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.DescribeUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DescribeUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.DescribeUserError,
      },
      options,
    );
  }

  /**
   * Get Group Id
   *
   * @remarks
   * Retrieves GroupId in an identity store. If you have access to a member account, you can use
   * this API operation from the member account. For more information, see Limiting access to the
   * identity store from member accounts in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.GetGroupIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroupId(
    request: AwsSsoIdentityStore.GetGroupIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.GetGroupIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#GetGroupId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetGroupIdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.GetGroupIdError,
      },
      options,
    );
  }

  /**
   * Get Group Membership Id
   *
   * @remarks
   * Retrieves the MembershipId in an identity store. If you have access to a member account, you
   * can use this API operation from the member account. For more information, see Limiting access
   * to the identity store from member accounts in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.GetGroupMembershipIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroupMembershipId(
    request: AwsSsoIdentityStore.GetGroupMembershipIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.GetGroupMembershipIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#GetGroupMembershipId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetGroupMembershipIdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.GetGroupMembershipIdError,
      },
      options,
    );
  }

  /**
   * Get User Id
   *
   * @remarks
   * Retrieves the UserId in an identity store. If you have access to a member account, you can use
   * this API operation from the member account. For more information, see Limiting access to the
   * identity store from member accounts in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.GetUserIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUserId(
    request: AwsSsoIdentityStore.GetUserIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.GetUserIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#GetUserId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUserIdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.GetUserIdError,
      },
      options,
    );
  }

  /**
   * Is Member In Groups
   *
   * @remarks
   * Checks the user's membership in all requested groups and returns if the member exists in all
   * queried groups. If you have access to a member account, you can use this API operation from the
   * member account. For more information, see Limiting access to the identity store from member
   * accounts in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.IsMemberInGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  isMemberInGroups(
    request: AwsSsoIdentityStore.IsMemberInGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.IsMemberInGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#IsMemberInGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.IsMemberInGroupsError,
      },
      options,
    );
  }

  /**
   * List Group Memberships
   *
   * @remarks
   * For the specified group in the specified identity store, returns the list of all
   * GroupMembership objects and returns results in paginated form. If you have access to a member
   * account, you can use this API operation from the member account. For more information, see
   * Limiting access to the identity store from member accounts in the IAM Identity Center User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.ListGroupMembershipsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupMemberships(
    request: AwsSsoIdentityStore.ListGroupMembershipsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupMembershipsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#ListGroupMemberships"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGroupMembershipsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.ListGroupMembershipsError,
      },
      options,
    );
  }

  /**
   * List Group Memberships For Member
   *
   * @remarks
   * For the specified member in the specified identity store, returns the list of all
   * GroupMembership objects and returns results in paginated form. If you have access to a member
   * account, you can use this API operation from the member account. For more information, see
   * Limiting access to the identity store from member accounts in the IAM Identity Center User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.ListGroupMembershipsForMemberError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupMembershipsForMember(
    request: AwsSsoIdentityStore.ListGroupMembershipsForMemberRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupMembershipsForMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi(
          "/#ListGroupMembershipsForMember",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListGroupMembershipsForMemberSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.ListGroupMembershipsForMemberError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Lists all groups in the identity store. Returns a paginated list of complete Group objects.
   * Filtering for a Group by the DisplayName attribute is deprecated. Instead, use the GetGroupId
   * API action. If you have access to a member account, you can use this API operation from the
   * member account. For more information, see Limiting access to the identity store from member
   * accounts in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.ListGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroups(
    request: AwsSsoIdentityStore.ListGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#ListGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.ListGroupsError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Lists all users in the identity store. Returns a paginated list of complete User objects.
   * Filtering for a User by the UserName attribute is deprecated. Instead, use the GetUserId API
   * action. If you have access to a member account, you can use this API operation from the member
   * account. For more information, see Limiting access to the identity store from member accounts
   * in the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.ListUsersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listUsers(
    request: AwsSsoIdentityStore.ListUsersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#ListUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUsersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.ListUsersError,
      },
      options,
    );
  }

  /**
   * Update Group
   *
   * @remarks
   * Updates the specified group metadata and attributes in the specified identity store.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.UpdateGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGroup(
    request: AwsSsoIdentityStore.UpdateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.UpdateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#UpdateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.UpdateGroupError,
      },
      options,
    );
  }

  /**
   * Update User
   *
   * @remarks
   * Updates the specified user metadata and attributes in the specified identity store.
   *
   * @returns Success
   *
   * @throws {@link AwsSsoIdentityStore.UpdateUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateUser(
    request: AwsSsoIdentityStore.UpdateUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsSsoIdentityStore.UpdateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#UpdateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsSsoIdentityStore.UpdateUserError,
      },
      options,
    );
  }
}

export namespace AwsSsoIdentityStore {
  export type CreateGroupRequestParams = {
    xAmzTarget: XAmzTargetCreateGroup;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateGroupMembershipRequestParams = {
    xAmzTarget: XAmzTargetCreateGroupMembership;
  };

  export class CreateGroupMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupMembershipError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserRequestParams = {
    xAmzTarget: XAmzTargetCreateUser;
  };

  export class CreateUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteGroup;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGroupMembershipRequestParams = {
    xAmzTarget: XAmzTargetDeleteGroupMembership;
  };

  export class DeleteGroupMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupMembershipError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserRequestParams = {
    xAmzTarget: XAmzTargetDeleteUser;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGroupRequestParams = {
    xAmzTarget: XAmzTargetDescribeGroup;
  };

  export class DescribeGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGroupMembershipRequestParams = {
    xAmzTarget: XAmzTargetDescribeGroupMembership;
  };

  export class DescribeGroupMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGroupMembershipError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUserRequestParams = {
    xAmzTarget: XAmzTargetDescribeUser;
  };

  export class DescribeUserError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetGroupIdRequestParams = {
    xAmzTarget: XAmzTargetGetGroupId;
  };

  export class GetGroupIdError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupIdError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetGroupMembershipIdRequestParams = {
    xAmzTarget: XAmzTargetGetGroupMembershipId;
  };

  export class GetGroupMembershipIdError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupMembershipIdError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserIdRequestParams = {
    xAmzTarget: XAmzTargetGetUserId;
  };

  export class GetUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserIdError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type IsMemberInGroupsRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi;
  };

  export class IsMemberInGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<IsMemberInGroupsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupMembershipsRequestParams = {
    xAmzTarget: XAmzTargetListGroupMemberships;
  };

  export class ListGroupMembershipsError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupMembershipsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupMembershipsForMemberRequestParams = {
    xAmzTarget: XAmzTargetListGroupMembershipsForMember;
  };

  export class ListGroupMembershipsForMemberError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupMembershipsForMemberError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupsRequestParams = {
    xAmzTarget: XAmzTargetListGroups;
  };

  export class ListGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUsersRequestParams = {
    xAmzTarget: XAmzTargetListUsers;
  };

  export class ListUsersError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateGroup;
  };

  export class UpdateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserRequestParams = {
    xAmzTarget: XAmzTargetUpdateUser;
  };

  export class UpdateUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
