import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnApplicationAssignmentApiSchema,
  type XAmzTargetAwsSingleSignOnApplicationAssignmentApi,
} from "../models/xamz-target-aws-single-sign-on-application-assignment-api.js";
import {
  xAmzTargetDeleteApplicationAssignmentSchema,
  type XAmzTargetDeleteApplicationAssignment,
} from "../models/xamz-target-delete-application-assignment.js";
import {
  xAmzTargetDescribeApplicationAssignmentSchema,
  type XAmzTargetDescribeApplicationAssignment,
} from "../models/xamz-target-describe-application-assignment.js";
import {
  xAmzTargetListApplicationAssignmentsForPrincipalSchema,
  type XAmzTargetListApplicationAssignmentsForPrincipal,
} from "../models/xamz-target-list-application-assignments-for-principal.js";
import {
  xAmzTargetListApplicationAssignmentsSchema,
  type XAmzTargetListApplicationAssignments,
} from "../models/xamz-target-list-application-assignments.js";
import type { Servers } from "../servers.js";

export class ApplicationAssignmentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application Assignment
   *
   * @remarks
   * Grant application access to a user or group.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAssignmentApi.CreateApplicationAssignmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApplicationAssignment(
    request: ApplicationAssignmentApi.CreateApplicationAssignmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAssignmentApi.CreateApplicationAssignmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateApplicationAssignment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnApplicationAssignmentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAssignmentApi.CreateApplicationAssignmentError,
      },
      options,
    );
  }

  /**
   * Delete Application Assignment
   *
   * @remarks
   * Revoke application access to an application by deleting application assignments for a user or
   * group.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAssignmentApi.DeleteApplicationAssignmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplicationAssignment(
    request: ApplicationAssignmentApi.DeleteApplicationAssignmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAssignmentApi.DeleteApplicationAssignmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApplicationAssignment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteApplicationAssignmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAssignmentApi.DeleteApplicationAssignmentError,
      },
      options,
    );
  }

  /**
   * Describe Application Assignment
   *
   * @remarks
   * Retrieves a direct assignment of a user or group to an application. If the user doesn’t have a
   * direct assignment to the application, the user may still have access to the application through
   * a group. Therefore, don’t use this API to test access to an application for a user. Instead use
   * ListApplicationAssignmentsForPrincipal.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAssignmentApi.DescribeApplicationAssignmentError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeApplicationAssignment(
    request: ApplicationAssignmentApi.DescribeApplicationAssignmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAssignmentApi.DescribeApplicationAssignmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeApplicationAssignment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeApplicationAssignmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAssignmentApi.DescribeApplicationAssignmentError,
      },
      options,
    );
  }

  /**
   * List Application Assignments
   *
   * @remarks
   * Lists Amazon Web Services account users that are assigned to an application.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAssignmentApi.ListApplicationAssignmentsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationAssignments(
    request: ApplicationAssignmentApi.ListApplicationAssignmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAssignmentApi.ListApplicationAssignmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationAssignments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationAssignmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAssignmentApi.ListApplicationAssignmentsError,
      },
      options,
    );
  }

  /**
   * List Application Assignments For Principal
   *
   * @remarks
   * Lists the applications to which a specified principal is assigned. You must provide a filter
   * when calling this action from a member account against your organization instance of IAM
   * Identity Center. A filter is not required when called from the management account against an
   * organization instance of IAM Identity Center, or from a member account against an account
   * instance of IAM Identity Center in the same account.
   *
   * @returns Success
   *
   * @throws {@link ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplicationAssignmentsForPrincipal(
    request: ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApplicationAssignmentsForPrincipal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApplicationAssignmentsForPrincipalSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError,
      },
      options,
    );
  }
}

export namespace ApplicationAssignmentApi {
  export type CreateApplicationAssignmentRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationAssignmentApi;
  };

  export class CreateApplicationAssignmentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationAssignmentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteApplicationAssignmentRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplicationAssignment;
  };

  export class DeleteApplicationAssignmentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationAssignmentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeApplicationAssignmentRequestParams = {
    xAmzTarget: XAmzTargetDescribeApplicationAssignment;
  };

  export class DescribeApplicationAssignmentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApplicationAssignmentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationAssignmentsRequestParams = {
    xAmzTarget: XAmzTargetListApplicationAssignments;
  };

  export class ListApplicationAssignmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationAssignmentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationAssignmentsForPrincipalRequestParams = {
    xAmzTarget: XAmzTargetListApplicationAssignmentsForPrincipal;
  };

  export class ListApplicationAssignmentsForPrincipalError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationAssignmentsForPrincipalError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
