import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApiSchema,
  type XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi,
} from "../models/xamz-target-aws-single-sign-on-application-authentication-method-api.js";
import {
  xAmzTargetDeleteApplicationAuthenticationMethodSchema,
  type XAmzTargetDeleteApplicationAuthenticationMethod,
} from "../models/xamz-target-delete-application-authentication-method.js";
import {
  xAmzTargetGetApplicationAuthenticationMethodSchema,
  type XAmzTargetGetApplicationAuthenticationMethod,
} from "../models/xamz-target-get-application-authentication-method.js";
import {
  xAmzTargetListApplicationAuthenticationMethodsSchema,
  type XAmzTargetListApplicationAuthenticationMethods,
} from "../models/xamz-target-list-application-authentication-methods.js";
import type { Servers } from "../servers.js";

export class ApplicationAuthenticationMethod {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Application Authentication Method
   *
   * @remarks
   * Deletes an authentication method from an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplicationAuthenticationMethod(
    request: ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApplicationAuthenticationMethod"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteApplicationAuthenticationMethodSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError,
      },
      options,
    );
  }

  /**
   * Get Application Authentication Method
   *
   * @remarks
   * Retrieves details about an authentication method used by an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplicationAuthenticationMethod(
    request: ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApplicationAuthenticationMethod"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApplicationAuthenticationMethodSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError,
      },
      options,
    );
  }

  /**
   * List Application Authentication Methods
   *
   * @remarks
   * Lists all of the authentication methods supported by the specified application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationAuthenticationMethods(
    request: ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationAuthenticationMethods"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationAuthenticationMethodsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError,
      },
      options,
    );
  }

  /**
   * Put Application Authentication Method
   *
   * @remarks
   * Adds or updates an authentication method for an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApplicationAuthenticationMethod(
    request: ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApplicationAuthenticationMethod"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError,
      },
      options,
    );
  }
}

export namespace ApplicationAuthenticationMethod {
  export type DeleteApplicationAuthenticationMethodRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplicationAuthenticationMethod;
  };

  export class DeleteApplicationAuthenticationMethodError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationAuthenticationMethodError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApplicationAuthenticationMethodRequestParams = {
    xAmzTarget: XAmzTargetGetApplicationAuthenticationMethod;
  };

  export class GetApplicationAuthenticationMethodError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationAuthenticationMethodError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationAuthenticationMethodsRequestParams = {
    xAmzTarget: XAmzTargetListApplicationAuthenticationMethods;
  };

  export class ListApplicationAuthenticationMethodsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationAuthenticationMethodsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApplicationAuthenticationMethodRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi;
  };

  export class PutApplicationAuthenticationMethodError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApplicationAuthenticationMethodError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
