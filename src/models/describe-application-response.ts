import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalOptionsSchema, type PortalOptions } from "./portal-options.js";
import { statusVariantEhrwnrSchema, type StatusVariantEhrwnr } from "./status-variant-ehrwnr.js";

export type DescribeApplicationResponse = {
  /** Specifies the ARN of the application. */
  applicationArn?: string;
  /** The ARN of the application provider under which the operation will run. */
  applicationProviderArn?: string;
  /** The application name. */
  name?: string;
  /** The account ID. */
  applicationAccount?: string;
  /**
   * The ARN of the IAM Identity Center application under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn?: string;
  /** The ARN of the identity store that is connected to the instance of IAM Identity Center. */
  identityStoreArn?: string;
  /** Specifies whether the application is enabled or disabled. */
  status?: StatusVariantEhrwnr;
  portalOptions?: PortalOptions;
  /** The description of the . */
  description?: string;
  /** The date the application was created. */
  createdDate?: Date;
  /** The Amazon Web Services Region where the application was created in IAM Identity Center. */
  createdFrom?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationResponseSchema: Schema<DescribeApplicationResponse> =
  s.object<DescribeApplicationResponse>(
    {
      applicationArn: s.optional(s.string()),
      applicationProviderArn: s.optional(s.string()),
      name: s.optional(s.string()),
      applicationAccount: s.optional(s.string()),
      instanceArn: s.optional(s.string()),
      identityStoreArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantEhrwnrSchema)),
      portalOptions: s.optional(s.lazy(() => portalOptionsSchema)),
      description: s.optional(s.string()),
      createdDate: s.optional(s.dateTime()),
      createdFrom: s.optional(s.string()),
      _keysMap: {
        applicationArn: "ApplicationArn",
        applicationProviderArn: "ApplicationProviderArn",
        name: "Name",
        applicationAccount: "ApplicationAccount",
        instanceArn: "InstanceArn",
        identityStoreArn: "IdentityStoreArn",
        status: "Status",
        portalOptions: "PortalOptions",
        description: "Description",
        createdDate: "CreatedDate",
        createdFrom: "CreatedFrom",
      },
    },
    { additionalProperties: s.json() },
  );
