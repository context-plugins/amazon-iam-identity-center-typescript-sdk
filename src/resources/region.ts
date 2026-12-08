import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSingleSignOnRegionApiSchema,
  type XAmzTargetAwsSingleSignOnRegionApi,
} from "../models/xamz-target-aws-single-sign-on-region-api.js";
import {
  xAmzTargetDescribeRegionSchema,
  type XAmzTargetDescribeRegion,
} from "../models/xamz-target-describe-region.js";
import {
  xAmzTargetListRegionsSchema,
  type XAmzTargetListRegions,
} from "../models/xamz-target-list-regions.js";
import {
  xAmzTargetRemoveRegionSchema,
  type XAmzTargetRemoveRegion,
} from "../models/xamz-target-remove-region.js";
import type { Servers } from "../servers.js";

export class Region {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Region
   *
   * @remarks
   * Adds a Region to an IAM Identity Center instance. This operation initiates an asynchronous
   * workflow to replicate the IAM Identity Center instance to the target Region. The Region status
   * is set to ADDING at first and changes to ACTIVE when the workflow completes. To use this
   * operation, your IAM Identity Center instance and the target Region must meet the requirements
   * described in the IAM Identity Center User Guide. The following actions are related to
   * AddRegion: RemoveRegion DescribeRegion ListRegions
   *
   * @returns Success
   *
   * @throws {@link Region.AddRegionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addRegion(
    request: Region.AddRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Region.AddRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSingleSignOnRegionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Region.AddRegionError,
      },
      options,
    );
  }

  /**
   * Describe Region
   *
   * @remarks
   * Retrieves details about a specific Region enabled in an IAM Identity Center instance. Details
   * include the Region name, current status (ACTIVE, ADDING, or REMOVING), the date when the Region
   * was added, and whether it is the primary Region. The request must be made from one of the
   * enabled Regions of the IAM Identity Center instance. The following actions are related to
   * DescribeRegion: AddRegion RemoveRegion ListRegions
   *
   * @returns Success
   *
   * @throws {@link Region.DescribeRegionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRegion(
    request: Region.DescribeRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Region.DescribeRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRegionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Region.DescribeRegionError,
      },
      options,
    );
  }

  /**
   * List Regions
   *
   * @remarks
   * Lists all enabled Regions of an IAM Identity Center instance, including those that are being
   * added or removed. This operation returns Regions with ACTIVE, ADDING, or REMOVING status. The
   * following actions are related to ListRegions: AddRegion RemoveRegion DescribeRegion
   *
   * @returns Success
   *
   * @throws {@link Region.ListRegionsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRegions(
    request: Region.ListRegionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Region.ListRegionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRegions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRegionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Region.ListRegionsError,
      },
      options,
    );
  }

  /**
   * Remove Region
   *
   * @remarks
   * Removes an additional Region from an IAM Identity Center instance. This operation initiates an
   * asynchronous workflow to clean up IAM Identity Center resources in the specified additional
   * Region. The Region status is set to REMOVING and the Region record is deleted when the workflow
   * completes. The request must be made from the primary Region. The target Region cannot be the
   * primary Region, and no other add or remove Region workflows can be in progress. The following
   * actions are related to RemoveRegion: AddRegion DescribeRegion ListRegions
   *
   * @returns Success
   *
   * @throws {@link Region.RemoveRegionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamIdentityCenterError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeRegion(
    request: Region.RemoveRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Region.RemoveRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveRegionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Region.RemoveRegionError,
      },
      options,
    );
  }
}

export namespace Region {
  export type AddRegionRequestParams = {
    xAmzTarget: XAmzTargetAwsSingleSignOnRegionApi;
  };

  export class AddRegionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddRegionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRegionRequestParams = {
    xAmzTarget: XAmzTargetDescribeRegion;
  };

  export class DescribeRegionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRegionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRegionsRequestParams = {
    xAmzTarget: XAmzTargetListRegions;
  };

  export class ListRegionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRegionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveRegionRequestParams = {
    xAmzTarget: XAmzTargetRemoveRegion;
  };

  export class RemoveRegionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveRegionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
