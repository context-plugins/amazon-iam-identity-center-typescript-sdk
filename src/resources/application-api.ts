import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnApplicationApiSchema,
  type XAmzTargetAwsSingleSignOnApplicationApi,
} from "../models/xamz-target-aws-single-sign-on-application-api.js";
import {
  xAmzTargetDeleteApplicationSchema,
  type XAmzTargetDeleteApplication,
} from "../models/xamz-target-delete-application.js";
import {
  xAmzTargetDescribeApplicationSchema,
  type XAmzTargetDescribeApplication,
} from "../models/xamz-target-describe-application.js";
import {
  xAmzTargetListApplicationsSchema,
  type XAmzTargetListApplications,
} from "../models/xamz-target-list-applications.js";
import {
  xAmzTargetUpdateApplicationSchema,
  type XAmzTargetUpdateApplication,
} from "../models/xamz-target-update-application.js";
import type { Servers } from "../servers.js";

export class ApplicationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates an OAuth 2.0 customer managed application in IAM Identity Center for the given
   * application provider. This API does not support creating SAML 2.0 customer managed applications
   * or Amazon Web Services managed applications. To learn how to create an Amazon Web Services
   * managed application, see the application user guide. You can create a SAML 2.0 customer managed
   * application in the Amazon Web Services Management Console only. See Setting up customer managed
   * SAML 2.0 applications. For more information on these application types, see Amazon Web Services
   * managed applications.
   *
   * @returns Success
   *
   * @throws {@link ApplicationApi.CreateApplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApplication(
    request: ApplicationApi.CreateApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationApi.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnApplicationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationApi.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Deletes the association with the application. The connected service resource still exists.
   *
   * @returns Success
   *
   * @throws {@link ApplicationApi.DeleteApplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplication(
    request: ApplicationApi.DeleteApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationApi.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationApi.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Describe Application
   *
   * @remarks
   * Retrieves the details of an application associated with an instance of IAM Identity Center.
   *
   * @returns Success
   *
   * @throws {@link ApplicationApi.DescribeApplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeApplication(
    request: ApplicationApi.DescribeApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationApi.DescribeApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationApi.DescribeApplicationError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists all applications associated with the instance of IAM Identity Center. When listing
   * applications for an organization instance in the management account, member accounts must use
   * the applicationAccount parameter to filter the list to only applications created from that
   * account. When listing applications for an account instance in the same member account, a filter
   * is not required.
   *
   * @returns Success
   *
   * @throws {@link ApplicationApi.ListApplicationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplications(
    request: ApplicationApi.ListApplicationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationApi.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListApplicationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationApi.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates application properties.
   *
   * @returns Success
   *
   * @throws {@link ApplicationApi.UpdateApplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApplication(
    request: ApplicationApi.UpdateApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationApi.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationApi.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace ApplicationApi {
  export type CreateApplicationRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationApi;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteApplicationRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplication;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeApplicationRequestParams = {
    xAmzTarget: XAmzTargetDescribeApplication;
  };

  export class DescribeApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApplicationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationsRequestParams = {
    xAmzTarget: XAmzTargetListApplications;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApplicationRequestParams = {
    xAmzTarget: XAmzTargetUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
