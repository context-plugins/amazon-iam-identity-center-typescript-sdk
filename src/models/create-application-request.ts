import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalOptionsSchema, type PortalOptions } from "./portal-options.js";
import { statusVariantEhrwnrSchema, type StatusVariantEhrwnr } from "./status-variant-ehrwnr.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateApplicationRequest = {
  /**
   * The ARN of the instance of IAM Identity Center under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The ARN of the application provider under which the operation will run. */
  applicationProviderArn: string;
  /** The name of the . */
  name: string;
  /** The description of the . */
  description?: string;
  portalOptions?: PortalOptions;
  /** Specifies tags to be attached to the application. */
  tags?: Tag[];
  /** Specifies whether the application is enabled or disabled. */
  status?: StatusVariantEhrwnr;
  /**
   * Specifies a unique, case-sensitive ID that you provide to ensure the idempotency of the
   * request. This lets you safely retry the request without accidentally performing the same
   * operation a second time. Passing the same value to a later call to an operation requires that
   * you also pass the same value for all other parameters. We recommend that you use a UUID type of
   * value. If you don't provide this value, then Amazon Web Services generates a random one for
   * you. If you retry the operation with the same ClientToken, but with different parameters, the
   * retry fails with an IdempotentParameterMismatch
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationRequestSchema: Schema<CreateApplicationRequest> =
  s.object<CreateApplicationRequest>(
    {
      instanceArn: s.string(),
      applicationProviderArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      portalOptions: s.optional(s.lazy(() => portalOptionsSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      status: s.optional(s.lazy(() => statusVariantEhrwnrSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        instanceArn: "InstanceArn",
        applicationProviderArn: "ApplicationProviderArn",
        name: "Name",
        description: "Description",
        portalOptions: "PortalOptions",
        tags: "Tags",
        status: "Status",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
