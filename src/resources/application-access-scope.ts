import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteApplicationAccessScopeSchema,
  type XAmzTargetDeleteApplicationAccessScope,
} from "../models/xamz-target-delete-application-access-scope.js";
import {
  xAmzTargetGetApplicationAccessScopeSchema,
  type XAmzTargetGetApplicationAccessScope,
} from "../models/xamz-target-get-application-access-scope.js";
import {
  xAmzTargetListApplicationAccessScopesSchema,
  type XAmzTargetListApplicationAccessScopes,
} from "../models/xamz-target-list-application-access-scopes.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class ApplicationAccessScope {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Application Access Scope
   *
   * @remarks
   * Deletes an IAM Identity Center access scope from an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAccessScope.DeleteApplicationAccessScopeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplicationAccessScope(
    request: ApplicationAccessScope.DeleteApplicationAccessScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAccessScope.DeleteApplicationAccessScopeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApplicationAccessScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteApplicationAccessScopeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAccessScope.DeleteApplicationAccessScopeError,
      },
      options,
    );
  }

  /**
   * Get Application Access Scope
   *
   * @remarks
   * Retrieves the authorized targets for an IAM Identity Center access scope for an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAccessScope.GetApplicationAccessScopeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplicationAccessScope(
    request: ApplicationAccessScope.GetApplicationAccessScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAccessScope.GetApplicationAccessScopeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApplicationAccessScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApplicationAccessScopeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAccessScope.GetApplicationAccessScopeError,
      },
      options,
    );
  }

  /**
   * List Application Access Scopes
   *
   * @remarks
   * Lists the access scopes and authorized targets associated with an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAccessScope.ListApplicationAccessScopesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationAccessScopes(
    request: ApplicationAccessScope.ListApplicationAccessScopesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAccessScope.ListApplicationAccessScopesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationAccessScopes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationAccessScopesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAccessScope.ListApplicationAccessScopesError,
      },
      options,
    );
  }

  /**
   * Put Application Access Scope
   *
   * @remarks
   * Adds or updates the list of authorized targets for an IAM Identity Center access scope for an
   * application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAccessScope.PutApplicationAccessScopeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApplicationAccessScope(
    request: ApplicationAccessScope.PutApplicationAccessScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAccessScope.PutApplicationAccessScopeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApplicationAccessScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAccessScope.PutApplicationAccessScopeError,
      },
      options,
    );
  }
}

export namespace ApplicationAccessScope {
  export type DeleteApplicationAccessScopeRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplicationAccessScope;
  };

  export class DeleteApplicationAccessScopeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationAccessScopeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApplicationAccessScopeRequestParams = {
    xAmzTarget: XAmzTargetGetApplicationAccessScope;
  };

  export class GetApplicationAccessScopeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationAccessScopeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationAccessScopesRequestParams = {
    xAmzTarget: XAmzTargetListApplicationAccessScopes;
  };

  export class ListApplicationAccessScopesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationAccessScopesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApplicationAccessScopeRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class PutApplicationAccessScopeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApplicationAccessScopeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
