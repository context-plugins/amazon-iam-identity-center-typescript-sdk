import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnIdentityStoreApiSchema,
  type XAmzTargetAwsSingleSignOnIdentityStoreApi,
} from "../models/xamz-target-aws-single-sign-on-identity-store-api.js";
import {
  xAmzTargetListIdentityStoresSchema,
  type XAmzTargetListIdentityStores,
} from "../models/xamz-target-list-identity-stores.js";
import {
  xAmzTargetUpdateIdentityStoreSchema,
  type XAmzTargetUpdateIdentityStore,
} from "../models/xamz-target-update-identity-store.js";
import type { Servers } from "../servers.js";

export class IdentityStoreApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Identity Store
   *
   * @remarks
   * Retrieves details about the specified identity store, including its Amazon Resource Name (ARN)
   * and network configuration.
   *
   * @returns Success
   *
   * @throws {@link IdentityStoreApi.DescribeIdentityStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeIdentityStore(
    request: IdentityStoreApi.DescribeIdentityStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IdentityStoreApi.DescribeIdentityStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#DescribeIdentityStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnIdentityStoreApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IdentityStoreApi.DescribeIdentityStoreError,
      },
      options,
    );
  }

  /**
   * List Identity Stores
   *
   * @remarks
   * Lists the identity stores that you have access to. This operation returns only the identity
   * store ID and Amazon Resource Name (ARN) of each identity store. To obtain additional
   * information about an identity store, call DescribeIdentityStore. This operation returns results
   * in paginated form. Use the NextToken parameter to retrieve additional pages of results.
   *
   * @returns Success
   *
   * @throws {@link IdentityStoreApi.ListIdentityStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdentityStores(
    request: IdentityStoreApi.ListIdentityStoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IdentityStoreApi.ListIdentityStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#ListIdentityStores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIdentityStoresSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IdentityStoreApi.ListIdentityStoresError,
      },
      options,
    );
  }

  /**
   * Update Identity Store
   *
   * @remarks
   * Updates the configuration of the specified identity store, including its network configuration.
   *
   * @returns Success
   *
   * @throws {@link IdentityStoreApi.UpdateIdentityStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdentityStore(
    request: IdentityStoreApi.UpdateIdentityStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IdentityStoreApi.UpdateIdentityStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsSingleSignOnAwsSsoIdentityStoreApi("/#UpdateIdentityStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateIdentityStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IdentityStoreApi.UpdateIdentityStoreError,
      },
      options,
    );
  }
}

export namespace IdentityStoreApi {
  export type DescribeIdentityStoreRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnIdentityStoreApi;
  };

  export class DescribeIdentityStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityStoreError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListIdentityStoresRequestParams = {
    xAmzTarget: XAmzTargetListIdentityStores;
  };

  export class ListIdentityStoresError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentityStoresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIdentityStoreRequestParams = {
    xAmzTarget: XAmzTargetUpdateIdentityStore;
  };

  export class UpdateIdentityStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdentityStoreError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
