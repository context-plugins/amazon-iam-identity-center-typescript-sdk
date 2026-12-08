import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnTrustedTokenIssuerApiSchema,
  type XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi,
} from "../models/xamz-target-aws-single-sign-on-trusted-token-issuer-api.js";
import {
  xAmzTargetDeleteTrustedTokenIssuerSchema,
  type XAmzTargetDeleteTrustedTokenIssuer,
} from "../models/xamz-target-delete-trusted-token-issuer.js";
import {
  xAmzTargetDescribeTrustedTokenIssuerSchema,
  type XAmzTargetDescribeTrustedTokenIssuer,
} from "../models/xamz-target-describe-trusted-token-issuer.js";
import {
  xAmzTargetListTrustedTokenIssuersSchema,
  type XAmzTargetListTrustedTokenIssuers,
} from "../models/xamz-target-list-trusted-token-issuers.js";
import {
  xAmzTargetUpdateTrustedTokenIssuerSchema,
  type XAmzTargetUpdateTrustedTokenIssuer,
} from "../models/xamz-target-update-trusted-token-issuer.js";
import type { Servers } from "../servers.js";

export class TrustedTokenIssuer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Trusted Token Issuer
   *
   * @remarks
   * Creates a connection to a trusted token issuer in an instance of IAM Identity Center. A trusted
   * token issuer enables trusted identity propagation to be used with applications that
   * authenticate outside of Amazon Web Services. This trusted token issuer describes an external
   * identity provider (IdP) that can generate claims or assertions in the form of access tokens for
   * a user. Applications enabled for IAM Identity Center can use these tokens for authentication.
   *
   * @returns Success
   *
   * @throws {@link TrustedTokenIssuer.CreateTrustedTokenIssuerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTrustedTokenIssuer(
    request: TrustedTokenIssuer.CreateTrustedTokenIssuerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustedTokenIssuer.CreateTrustedTokenIssuerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTrustedTokenIssuer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnTrustedTokenIssuerApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustedTokenIssuer.CreateTrustedTokenIssuerError,
      },
      options,
    );
  }

  /**
   * Delete Trusted Token Issuer
   *
   * @remarks
   * Deletes a trusted token issuer configuration from an instance of IAM Identity Center. Deleting
   * this trusted token issuer configuration will cause users to lose access to any applications
   * that are configured to use the trusted token issuer.
   *
   * @returns Success
   *
   * @throws {@link TrustedTokenIssuer.DeleteTrustedTokenIssuerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTrustedTokenIssuer(
    request: TrustedTokenIssuer.DeleteTrustedTokenIssuerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustedTokenIssuer.DeleteTrustedTokenIssuerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTrustedTokenIssuer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteTrustedTokenIssuerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustedTokenIssuer.DeleteTrustedTokenIssuerError,
      },
      options,
    );
  }

  /**
   * Describe Trusted Token Issuer
   *
   * @remarks
   * Retrieves details about a trusted token issuer configuration stored in an instance of IAM
   * Identity Center. Details include the name of the trusted token issuer, the issuer URL, and the
   * path of the source attribute and the destination attribute for a trusted token issuer
   * configuration.
   *
   * @returns Success
   *
   * @throws {@link TrustedTokenIssuer.DescribeTrustedTokenIssuerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTrustedTokenIssuer(
    request: TrustedTokenIssuer.DescribeTrustedTokenIssuerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustedTokenIssuer.DescribeTrustedTokenIssuerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTrustedTokenIssuer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTrustedTokenIssuerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustedTokenIssuer.DescribeTrustedTokenIssuerError,
      },
      options,
    );
  }

  /**
   * List Trusted Token Issuers
   *
   * @remarks
   * Lists all the trusted token issuers configured in an instance of IAM Identity Center.
   *
   * @returns Success
   *
   * @throws {@link TrustedTokenIssuer.ListTrustedTokenIssuersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTrustedTokenIssuers(
    request: TrustedTokenIssuer.ListTrustedTokenIssuersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustedTokenIssuer.ListTrustedTokenIssuersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTrustedTokenIssuers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTrustedTokenIssuersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustedTokenIssuer.ListTrustedTokenIssuersError,
      },
      options,
    );
  }

  /**
   * Update Trusted Token Issuer
   *
   * @remarks
   * Updates the name of the trusted token issuer, or the path of a source attribute or destination
   * attribute for a trusted token issuer configuration. Updating this trusted token issuer
   * configuration might cause users to lose access to any applications that are configured to use
   * the trusted token issuer.
   *
   * @returns Success
   *
   * @throws {@link TrustedTokenIssuer.UpdateTrustedTokenIssuerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTrustedTokenIssuer(
    request: TrustedTokenIssuer.UpdateTrustedTokenIssuerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustedTokenIssuer.UpdateTrustedTokenIssuerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTrustedTokenIssuer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateTrustedTokenIssuerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustedTokenIssuer.UpdateTrustedTokenIssuerError,
      },
      options,
    );
  }
}

export namespace TrustedTokenIssuer {
  export type CreateTrustedTokenIssuerRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi;
  };

  export class CreateTrustedTokenIssuerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustedTokenIssuerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTrustedTokenIssuerRequestParams = {
    xAmzTarget: XAmzTargetDeleteTrustedTokenIssuer;
  };

  export class DeleteTrustedTokenIssuerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustedTokenIssuerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrustedTokenIssuerRequestParams = {
    xAmzTarget: XAmzTargetDescribeTrustedTokenIssuer;
  };

  export class DescribeTrustedTokenIssuerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrustedTokenIssuerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTrustedTokenIssuersRequestParams = {
    xAmzTarget: XAmzTargetListTrustedTokenIssuers;
  };

  export class ListTrustedTokenIssuersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrustedTokenIssuersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTrustedTokenIssuerRequestParams = {
    xAmzTarget: XAmzTargetUpdateTrustedTokenIssuer;
  };

  export class UpdateTrustedTokenIssuerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrustedTokenIssuerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
