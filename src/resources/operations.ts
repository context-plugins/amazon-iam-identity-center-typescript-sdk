import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  clientRegisterRequestSchema,
  type ClientRegisterRequest,
} from "../models/client-register-request.js";
import { createTokenResponseSchema, type CreateTokenResponse } from "../models/create-token-response.js";
import {
  createTokenWithIamResponseSchema,
  type CreateTokenWithIamResponse,
} from "../models/create-token-with-iam-response.js";
import {
  deviceAuthorizationRequestSchema,
  type DeviceAuthorizationRequest,
} from "../models/device-authorization-request.js";
import {
  getRoleCredentialsResponseSchema,
  type GetRoleCredentialsResponse,
} from "../models/get-role-credentials-response.js";
import {
  invalidClientExceptionSchema,
  type InvalidClientException,
} from "../models/invalid-client-exception.js";
import {
  invalidClientMetadataExceptionSchema,
  type InvalidClientMetadataException,
} from "../models/invalid-client-metadata-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listAccountRolesResponseSchema,
  type ListAccountRolesResponse,
} from "../models/list-account-roles-response.js";
import { listAccountsResponseSchema, type ListAccountsResponse } from "../models/list-accounts-response.js";
import {
  oidcAccessDeniedExceptionSchema,
  type OidcAccessDeniedException,
} from "../models/oidc-access-denied-exception.js";
import {
  oidcInternalServerExceptionSchema,
  type OidcInternalServerException,
} from "../models/oidc-internal-server-exception.js";
import {
  oidcInvalidRequestExceptionSchema,
  type OidcInvalidRequestException,
} from "../models/oidc-invalid-request-exception.js";
import {
  registerClientResponseSchema,
  type RegisterClientResponse,
} from "../models/register-client-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startDeviceAuthorizationResponseSchema,
  type StartDeviceAuthorizationResponse,
} from "../models/start-device-authorization-response.js";
import { tokenAwsIamTRequestSchema, type TokenAwsIamTRequest } from "../models/token-aws-iam-trequest.js";
import { tokenRequestSchema, type TokenRequest } from "../models/token-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  xAmzTargetDescribeApplicationProviderSchema,
  type XAmzTargetDescribeApplicationProvider,
} from "../models/xamz-target-describe-application-provider.js";
import {
  xAmzTargetGetApplicationAssignmentConfigurationSchema,
  type XAmzTargetGetApplicationAssignmentConfiguration,
} from "../models/xamz-target-get-application-assignment-configuration.js";
import {
  xAmzTargetGetApplicationSessionConfigurationSchema,
  type XAmzTargetGetApplicationSessionConfiguration,
} from "../models/xamz-target-get-application-session-configuration.js";
import {
  xAmzTargetIsMemberInGroupsSchema,
  type XAmzTargetIsMemberInGroups,
} from "../models/xamz-target-is-member-in-groups.js";
import {
  xAmzTargetListAccountAssignmentsForPrincipalSchema,
  type XAmzTargetListAccountAssignmentsForPrincipal,
} from "../models/xamz-target-list-account-assignments-for-principal.js";
import {
  xAmzTargetListApplicationProvidersSchema,
  type XAmzTargetListApplicationProviders,
} from "../models/xamz-target-list-application-providers.js";
import {
  xAmzTargetProvisionPermissionSetSchema,
  type XAmzTargetProvisionPermissionSet,
} from "../models/xamz-target-provision-permission-set.js";
import {
  xAmzTargetPutApplicationAssignmentConfigurationSchema,
  type XAmzTargetPutApplicationAssignmentConfiguration,
} from "../models/xamz-target-put-application-assignment-configuration.js";
import {
  xAmzTargetPutApplicationSessionConfigurationSchema,
  type XAmzTargetPutApplicationSessionConfiguration,
} from "../models/xamz-target-put-application-session-configuration.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Token
   *
   * @remarks
   * Creates and returns access and refresh tokens for clients that are authenticated using client
   * secrets. The access token can be used to fetch short-lived credentials for the assigned AWS
   * accounts or to access application APIs using bearer authentication.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTokenError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createToken(
    request: Operations.CreateTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateTokenResponse, Operations.CreateTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/token"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tokenRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createTokenResponseSchema },
        errorFactory: Operations.CreateTokenError,
      },
      options,
    );
  }

  /**
   * Create Token With IAM
   *
   * @remarks
   * Creates and returns access and refresh tokens for authorized client applications that are
   * authenticated using any IAM entity, such as a service role or user. These tokens might contain
   * defined scopes that specify permissions such as read:profile or write:data. Through
   * downscoping, you can use the scopes parameter to request tokens with reduced permissions
   * compared to the original client application's permissions or, if applicable, the refresh
   * token's scopes. The access token can be used to fetch short-lived credentials for the assigned
   * Amazon Web Services accounts or to access application APIs using bearer authentication. This
   * API is used with Signature Version 4. For more information, see Amazon Web Services Signature
   * Version 4 for API Requests.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTokenWithIamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTokenWithIam(
    request: Operations.CreateTokenWithIamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateTokenWithIamResponse, Operations.CreateTokenWithIamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/token?aws_iam=t"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tokenAwsIamTRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTokenWithIamResponseSchema },
        errorFactory: Operations.CreateTokenWithIamError,
      },
      options,
    );
  }

  /**
   * Describe Application Provider
   *
   * @remarks
   * Retrieves details about a provider that can be used to connect an Amazon Web Services managed
   * application or customer managed application to IAM Identity Center.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeApplicationProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeApplicationProvider(
    request: Operations.DescribeApplicationProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeApplicationProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeApplicationProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeApplicationProviderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeApplicationProviderError,
      },
      options,
    );
  }

  /**
   * Get Application Assignment Configuration
   *
   * @remarks
   * Retrieves the configuration of PutApplicationAssignmentConfiguration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetApplicationAssignmentConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplicationAssignmentConfiguration(
    request: Operations.GetApplicationAssignmentConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetApplicationAssignmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApplicationAssignmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApplicationAssignmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetApplicationAssignmentConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Application Session Configuration
   *
   * @remarks
   * Retrieves the session configuration for an application in IAM Identity Center. The session
   * configuration determines how users can access an application. This includes whether user
   * background sessions are enabled. User background sessions allow users to start a job on a
   * supported Amazon Web Services managed application without having to remain signed in to an
   * active session while the job runs.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetApplicationSessionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplicationSessionConfiguration(
    request: Operations.GetApplicationSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetApplicationSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApplicationSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApplicationSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetApplicationSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Role Credentials
   *
   * @remarks
   * Returns the STS short-term credentials for a given role name that is assigned to the user.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRoleCredentialsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRoleCredentials(
    request: Operations.GetRoleCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRoleCredentialsResponse, Operations.GetRoleCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/federation/credentials"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "role_name", value: request.roleName, schema: s.string() },
          { name: "account_id", value: request.accountId, schema: s.string() },
        ],
        headers: [{ name: "x-amz-sso_bearer_token", value: request.xAmzSsoBearerToken, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRoleCredentialsResponseSchema },
        errorFactory: Operations.GetRoleCredentialsError,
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
   * @throws {@link Operations.IsMemberInGroups2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  isMemberInGroups2(
    request: Operations.IsMemberInGroups2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.IsMemberInGroups2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#IsMemberInGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetIsMemberInGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.IsMemberInGroups2Error,
      },
      options,
    );
  }

  /**
   * List Account Assignments For Principal
   *
   * @remarks
   * Retrieves a list of the IAM Identity Center associated Amazon Web Services accounts that the
   * principal has access to. This action must be called from the management account containing your
   * organization instance of IAM Identity Center. This action is not valid for account instances of
   * IAM Identity Center.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountAssignmentsForPrincipalError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountAssignmentsForPrincipal(
    request: Operations.ListAccountAssignmentsForPrincipalRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAccountAssignmentsForPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountAssignmentsForPrincipal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAccountAssignmentsForPrincipalSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAccountAssignmentsForPrincipalError,
      },
      options,
    );
  }

  /**
   * List Account Roles
   *
   * @remarks
   * Lists all roles that are assigned to the user for a given AWS account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountRolesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccountRoles(
    request: Operations.ListAccountRolesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccountRolesResponse, Operations.ListAccountRolesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/assignment/roles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "account_id", value: request.accountId, schema: s.string() },
          { name: "next_token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max_result", value: request.maxResult, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "x-amz-sso_bearer_token", value: request.xAmzSsoBearerToken, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccountRolesResponseSchema },
        errorFactory: Operations.ListAccountRolesError,
      },
      options,
    );
  }

  /**
   * List Accounts
   *
   * @remarks
   * Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the
   * administrator of the account. For more information, see Assign User Access in the IAM Identity
   * Center User Guide. This operation returns a paginated response.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccounts(
    request: Operations.ListAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccountsResponse, Operations.ListAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/assignment/accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "next_token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max_result", value: request.maxResult, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "x-amz-sso_bearer_token", value: request.xAmzSsoBearerToken, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccountsResponseSchema },
        errorFactory: Operations.ListAccountsError,
      },
      options,
    );
  }

  /**
   * List Application Providers
   *
   * @remarks
   * Lists the application providers configured in the IAM Identity Center identity store.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListApplicationProvidersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationProviders(
    request: Operations.ListApplicationProvidersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListApplicationProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationProvidersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListApplicationProvidersError,
      },
      options,
    );
  }

  /**
   * Logout
   *
   * @remarks
   * Removes the locally stored SSO tokens from the client-side cache and sends an API call to the
   * IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center
   * sign in session. If a user uses IAM Identity Center to access the AWS CLI, the user’s IAM
   * Identity Center sign in session is used to obtain an IAM session, as specified in the
   * corresponding IAM Identity Center permission set. More specifically, IAM Identity Center
   * assumes an IAM role in the target account on behalf of the user, and the corresponding
   * temporary AWS credentials are returned to the client. After user logout, any existing IAM role
   * sessions that were created by using IAM Identity Center permission sets continue based on the
   * duration configured in the permission set. For more information, see User authentications in
   * the IAM Identity Center User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.LogoutError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  logout(
    request: Operations.LogoutRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.LogoutError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/logout"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "x-amz-sso_bearer_token", value: request.xAmzSsoBearerToken, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.LogoutError,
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
   * @throws {@link Operations.ProvisionPermissionSet2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  provisionPermissionSet2(
    request: Operations.ProvisionPermissionSet2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ProvisionPermissionSet2Error> {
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
        errorFactory: Operations.ProvisionPermissionSet2Error,
      },
      options,
    );
  }

  /**
   * Put Application Assignment Configuration
   *
   * @remarks
   * Configure how users gain access to an application. If AssignmentsRequired is true (default
   * value), users don’t have access to the application unless an assignment is created using the
   * CreateApplicationAssignment API. If false, all users have access to the application. If an
   * assignment is created using CreateApplicationAssignment., the user retains access if
   * AssignmentsRequired is set to true.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutApplicationAssignmentConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApplicationAssignmentConfiguration(
    request: Operations.PutApplicationAssignmentConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutApplicationAssignmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApplicationAssignmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutApplicationAssignmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutApplicationAssignmentConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Application Session Configuration
   *
   * @remarks
   * Updates the session configuration for an application in IAM Identity Center. The session
   * configuration determines how users can access an application. This includes whether user
   * background sessions are enabled. User background sessions allow users to start a job on a
   * supported Amazon Web Services managed application without having to remain signed in to an
   * active session while the job runs.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutApplicationSessionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApplicationSessionConfiguration(
    request: Operations.PutApplicationSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutApplicationSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApplicationSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutApplicationSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutApplicationSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Register Client
   *
   * @remarks
   * Registers a public client with IAM Identity Center. This allows clients to perform
   * authorization using the authorization code grant with Proof Key for Code Exchange (PKCE) or the
   * device code grant.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterClientError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerClient(
    request: Operations.RegisterClientRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterClientResponse, Operations.RegisterClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/client/register"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clientRegisterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerClientResponseSchema },
        errorFactory: Operations.RegisterClientError,
      },
      options,
    );
  }

  /**
   * Start Device Authorization
   *
   * @remarks
   * Initiates device authorization by requesting a pair of verification codes from the
   * authorization service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDeviceAuthorizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDeviceAuthorization(
    request: Operations.StartDeviceAuthorizationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartDeviceAuthorizationResponse, Operations.StartDeviceAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/device_authorization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deviceAuthorizationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDeviceAuthorizationResponseSchema },
        errorFactory: Operations.StartDeviceAuthorizationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateTokenRequest = {
    body?: TokenRequest;
  };

  export class CreateTokenError extends ApiError {
    declare readonly payload:
      | Declared<"oidcAccessDeniedException", OidcAccessDeniedException>
      | Declared<"oidcInternalServerException", OidcInternalServerException>
      | Declared<"invalidClientException", InvalidClientException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTokenError> = [
      {
        on: 400,
        kind: "oidcAccessDeniedException",
        decode: { kind: "json", schema: oidcAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "oidcInternalServerException",
        decode: { kind: "json", schema: oidcInternalServerExceptionSchema },
      },
      {
        on: 401,
        kind: "invalidClientException",
        decode: { kind: "json", schema: invalidClientExceptionSchema },
      },
    ];
  }

  export type CreateTokenWithIamRequest = {
    body?: TokenAwsIamTRequest;
  };

  export class CreateTokenWithIamError extends ApiError {
    declare readonly payload:
      | Declared<"oidcAccessDeniedException", OidcAccessDeniedException>
      | Declared<"oidcInternalServerException", OidcInternalServerException>
      | Declared<"invalidClientException", InvalidClientException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTokenWithIamError> = [
      {
        on: 400,
        kind: "oidcAccessDeniedException",
        decode: { kind: "json", schema: oidcAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "oidcInternalServerException",
        decode: { kind: "json", schema: oidcInternalServerExceptionSchema },
      },
      {
        on: 401,
        kind: "invalidClientException",
        decode: { kind: "json", schema: invalidClientExceptionSchema },
      },
    ];
  }

  export type DescribeApplicationProviderRequestParams = {
    xAmzTarget: XAmzTargetDescribeApplicationProvider;
  };

  export class DescribeApplicationProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApplicationProviderError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApplicationAssignmentConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetApplicationAssignmentConfiguration;
  };

  export class GetApplicationAssignmentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationAssignmentConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApplicationSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetApplicationSessionConfiguration;
  };

  export class GetApplicationSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationSessionConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRoleCredentialsRequest = {
    /** The friendly name of the role that is assigned to the user. */
    roleName: string;
    /** The identifier for the AWS account that is assigned to the user. */
    accountId: string;
    /**
     * The token issued by the CreateToken API call. For more information, see CreateToken in the
     * IAM Identity Center OIDC API Reference Guide.
     */
    xAmzSsoBearerToken: string;
  };

  export class GetRoleCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoleCredentialsError> = [
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type IsMemberInGroups2Request = {
    xAmzTarget: XAmzTargetIsMemberInGroups;
  };

  export class IsMemberInGroups2Error extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<IsMemberInGroups2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountAssignmentsForPrincipalRequestParams = {
    xAmzTarget: XAmzTargetListAccountAssignmentsForPrincipal;
  };

  export class ListAccountAssignmentsForPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAssignmentsForPrincipalError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountRolesRequest = {
    /** The identifier for the AWS account that is assigned to the user. */
    accountId: string;
    /** The page token from the previous response output when you request subsequent pages. */
    nextToken?: string;
    /** The number of items that clients can request per page. */
    maxResult?: number;
    /**
     * The token issued by the CreateToken API call. For more information, see CreateToken in the
     * IAM Identity Center OIDC API Reference Guide.
     */
    xAmzSsoBearerToken: string;
  };

  export class ListAccountRolesError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountRolesError> = [
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListAccountsRequest = {
    /**
     * (Optional) When requesting subsequent pages, this is the page token from the previous
     * response output.
     */
    nextToken?: string;
    /** This is the number of items clients can request per page. */
    maxResult?: number;
    /**
     * The token issued by the CreateToken API call. For more information, see CreateToken in the
     * IAM Identity Center OIDC API Reference Guide.
     */
    xAmzSsoBearerToken: string;
  };

  export class ListAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountsError> = [
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListApplicationProvidersRequestParams = {
    xAmzTarget: XAmzTargetListApplicationProviders;
  };

  export class ListApplicationProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationProvidersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type LogoutRequest = {
    /**
     * The token issued by the CreateToken API call. For more information, see CreateToken in the
     * IAM Identity Center OIDC API Reference Guide.
     */
    xAmzSsoBearerToken: string;
  };

  export class LogoutError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<LogoutError> = [
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ProvisionPermissionSet2Request = {
    xAmzTarget: XAmzTargetProvisionPermissionSet;
  };

  export class ProvisionPermissionSet2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProvisionPermissionSet2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApplicationAssignmentConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutApplicationAssignmentConfiguration;
  };

  export class PutApplicationAssignmentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApplicationAssignmentConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApplicationSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutApplicationSessionConfiguration;
  };

  export class PutApplicationSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApplicationSessionConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterClientRequest = {
    body?: ClientRegisterRequest;
  };

  export class RegisterClientError extends ApiError {
    declare readonly payload:
      | Declared<"oidcInternalServerException", OidcInternalServerException>
      | Declared<"invalidClientMetadataException", InvalidClientMetadataException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterClientError> = [
      {
        on: 500,
        kind: "oidcInternalServerException",
        decode: { kind: "json", schema: oidcInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidClientMetadataException",
        decode: { kind: "json", schema: invalidClientMetadataExceptionSchema },
      },
    ];
  }

  export type StartDeviceAuthorizationRequest = {
    body?: DeviceAuthorizationRequest;
  };

  export class StartDeviceAuthorizationError extends ApiError {
    declare readonly payload:
      | Declared<"oidcInternalServerException", OidcInternalServerException>
      | Declared<"invalidClientException", InvalidClientException>
      | Declared<"oidcInvalidRequestException", OidcInvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDeviceAuthorizationError> = [
      {
        on: 500,
        kind: "oidcInternalServerException",
        decode: { kind: "json", schema: oidcInternalServerExceptionSchema },
      },
      {
        on: 401,
        kind: "invalidClientException",
        decode: { kind: "json", schema: invalidClientExceptionSchema },
      },
      {
        on: 400,
        kind: "oidcInvalidRequestException",
        decode: { kind: "json", schema: oidcInvalidRequestExceptionSchema },
      },
    ];
  }
}
