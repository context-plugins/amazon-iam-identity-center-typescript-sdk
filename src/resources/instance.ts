import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnInstanceApiSchema,
  type XAmzTargetAwsSingleSignOnInstanceApi,
} from "../models/xamz-target-aws-single-sign-on-instance-api.js";
import {
  xAmzTargetDeleteInstanceSchema,
  type XAmzTargetDeleteInstance,
} from "../models/xamz-target-delete-instance.js";
import {
  xAmzTargetDescribeInstanceSchema,
  type XAmzTargetDescribeInstance,
} from "../models/xamz-target-describe-instance.js";
import {
  xAmzTargetListInstancesSchema,
  type XAmzTargetListInstances,
} from "../models/xamz-target-list-instances.js";
import {
  xAmzTargetUpdateInstanceSchema,
  type XAmzTargetUpdateInstance,
} from "../models/xamz-target-update-instance.js";
import type { Servers } from "../servers.js";

export class Instance {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Instance
   *
   * @remarks
   * Creates an instance of IAM Identity Center for a standalone Amazon Web Services account that is
   * not managed by Organizations or a member Amazon Web Services account in an organization. You
   * can create only one instance per account and across all Amazon Web Services Regions. The
   * CreateInstance request is rejected if the following apply: The instance is created within the
   * organization management account. An instance already exists in the same account.
   *
   * @returns Success
   *
   * @throws {@link Instance.CreateInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstance(
    request: Instance.CreateInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instance.CreateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnInstanceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instance.CreateInstanceError,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @remarks
   * Deletes the instance of IAM Identity Center. Only the account that owns the instance can call
   * this API. Neither the delegated administrator nor member account can delete the organization
   * instance, but those roles can delete their own instance.
   *
   * @returns Success
   *
   * @throws {@link Instance.DeleteInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInstance(
    request: Instance.DeleteInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instance.DeleteInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instance.DeleteInstanceError,
      },
      options,
    );
  }

  /**
   * Describe Instance
   *
   * @remarks
   * Returns the details of an instance of IAM Identity Center. The status can be one of the
   * following: CREATE_IN_PROGRESS - The instance is in the process of being created. When the
   * instance is ready for use, DescribeInstance returns the status of ACTIVE. While the instance is
   * in the CREATE_IN_PROGRESS state, you can call only DescribeInstance and DeleteInstance
   * operations. DELETE_IN_PROGRESS - The instance is being deleted. Returns AccessDeniedException
   * after the delete operation completes. ACTIVE - The instance is active.
   *
   * @returns Success
   *
   * @throws {@link Instance.DescribeInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInstance(
    request: Instance.DescribeInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instance.DescribeInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instance.DescribeInstanceError,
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
   * @throws {@link Instance.ListInstances2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstances2(
    request: Instance.ListInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instance.ListInstances2Error> {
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
        errorFactory: Instance.ListInstances2Error,
      },
      options,
    );
  }

  /**
   * Update Instance
   *
   * @remarks
   * Update the details for the instance of IAM Identity Center that is owned by the Amazon Web
   * Services account. In a single UpdateInstance request, you can perform only one of the following
   * operations: Update the encryption configuration of the instance by specifying
   * EncryptionConfiguration. Enable permission sets for the instance by specifying
   * PermissionSetsEnabled. If you specify both EncryptionConfiguration and PermissionSetsEnabled in
   * a request, the request returns a ValidationException. To perform both operations, call
   * UpdateInstance separately for each. You can make the two calls in parallel.
   *
   * @returns Success
   *
   * @throws {@link Instance.UpdateInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInstance(
    request: Instance.UpdateInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instance.UpdateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instance.UpdateInstanceError,
      },
      options,
    );
  }
}

export namespace Instance {
  export type CreateInstanceRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnInstanceApi;
  };

  export class CreateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceRequestParams = {
    xAmzTarget: XAmzTargetDeleteInstance;
  };

  export class DeleteInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstanceRequestParams = {
    xAmzTarget: XAmzTargetDescribeInstance;
  };

  export class DescribeInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstances2Request = {
    xAmzTarget: XAmzTargetListInstances;
  };

  export class ListInstances2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstances2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInstanceRequestParams = {
    xAmzTarget: XAmzTargetUpdateInstance;
  };

  export class UpdateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
