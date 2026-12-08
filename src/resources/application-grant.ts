import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnApplicationGrantApiSchema,
  type XAmzTargetAwsSingleSignOnApplicationGrantApi,
} from "../models/xamz-target-aws-single-sign-on-application-grant-api.js";
import {
  xAmzTargetDeleteApplicationGrantSchema,
  type XAmzTargetDeleteApplicationGrant,
} from "../models/xamz-target-delete-application-grant.js";
import {
  xAmzTargetGetApplicationGrantSchema,
  type XAmzTargetGetApplicationGrant,
} from "../models/xamz-target-get-application-grant.js";
import {
  xAmzTargetListApplicationGrantsSchema,
  type XAmzTargetListApplicationGrants,
} from "../models/xamz-target-list-application-grants.js";
import type { Servers } from "../servers.js";

export class ApplicationGrant {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Application Grant
   *
   * @remarks
   * Deletes a grant from an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationGrant.DeleteApplicationGrantError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplicationGrant(
    request: ApplicationGrant.DeleteApplicationGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationGrant.DeleteApplicationGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApplicationGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteApplicationGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationGrant.DeleteApplicationGrantError,
      },
      options,
    );
  }

  /**
   * Get Application Grant
   *
   * @remarks
   * Retrieves details about an application grant.
   *
   * @returns Success
   *
   * @throws {@link ApplicationGrant.GetApplicationGrantError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplicationGrant(
    request: ApplicationGrant.GetApplicationGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationGrant.GetApplicationGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApplicationGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetApplicationGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationGrant.GetApplicationGrantError,
      },
      options,
    );
  }

  /**
   * List Application Grants
   *
   * @remarks
   * List the grants associated with an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationGrant.ListApplicationGrantsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationGrants(
    request: ApplicationGrant.ListApplicationGrantsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationGrant.ListApplicationGrantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationGrants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListApplicationGrantsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationGrant.ListApplicationGrantsError,
      },
      options,
    );
  }

  /**
   * Put Application Grant
   *
   * @remarks
   * Creates a configuration for an application to use grants. Conceptually grants are authorization
   * to request actions related to tokens. This configuration will be used when parties are
   * requesting and receiving tokens during the trusted identity propagation process. For more
   * information on the IAM Identity Center supported grant workflows, see SAML 2.0 and OAuth 2.0. A
   * grant is created between your applications and Identity Center instance which enables an
   * application to use specified mechanisms to obtain tokens. These tokens are used by your
   * applications to gain access to Amazon Web Services resources on behalf of users. The following
   * elements are within these exchanges: Requester - The application requesting access to Amazon
   * Web Services resources. Subject - Typically the user that is requesting access to Amazon Web
   * Services resources. Grant - Conceptually, a grant is authorization to access Amazon Web
   * Services resources. These grants authorize token generation for authenticating access to the
   * requester and for the request to make requests on behalf of the subjects. There are four types
   * of grants: AuthorizationCode - Allows an application to request authorization through a series
   * of
   *
   * @returns Success
   *
   * @throws {@link ApplicationGrant.PutApplicationGrantError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putApplicationGrant(
    request: ApplicationGrant.PutApplicationGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationGrant.PutApplicationGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutApplicationGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnApplicationGrantApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationGrant.PutApplicationGrantError,
      },
      options,
    );
  }
}

export namespace ApplicationGrant {
  export type DeleteApplicationGrantRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplicationGrant;
  };

  export class DeleteApplicationGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationGrantError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApplicationGrantRequestParams = {
    xAmzTarget: XAmzTargetGetApplicationGrant;
  };

  export class GetApplicationGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationGrantError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationGrantsRequestParams = {
    xAmzTarget: XAmzTargetListApplicationGrants;
  };

  export class ListApplicationGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationGrantsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutApplicationGrantRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationGrantApi;
  };

  export class PutApplicationGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApplicationGrantError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
