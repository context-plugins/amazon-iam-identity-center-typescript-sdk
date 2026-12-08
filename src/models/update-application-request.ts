import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantEhrwnrSchema, type StatusVariantEhrwnr } from "./status-variant-ehrwnr.js";
import {
  updateApplicationPortalOptionsSchema,
  type UpdateApplicationPortalOptions,
} from "./update-application-portal-options.js";

export type UpdateApplicationRequest = {
  /**
   * Specifies the ARN of the application. For more information about ARNs, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services General
   * Reference.
   */
  applicationArn: string;
  /** Specifies the updated name for the application. */
  name?: string;
  /** The description of the . */
  description?: string;
  /** Specifies whether the application is enabled or disabled. */
  status?: StatusVariantEhrwnr;
  portalOptions?: UpdateApplicationPortalOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationRequestSchema: Schema<UpdateApplicationRequest> =
  s.object<UpdateApplicationRequest>(
    {
      applicationArn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantEhrwnrSchema)),
      portalOptions: s.optional(s.lazy(() => updateApplicationPortalOptionsSchema)),
      _keysMap: {
        applicationArn: "ApplicationArn",
        name: "Name",
        description: "Description",
        status: "Status",
        portalOptions: "PortalOptions",
      },
    },
    { additionalProperties: s.json() },
  );
