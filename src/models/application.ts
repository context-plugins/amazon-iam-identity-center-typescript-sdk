import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalOptionsSchema, type PortalOptions } from "./portal-options.js";
import { statusSchema, type Status } from "./status.js";

export type Application = {
  /** The ARN of the application. */
  applicationArn?: string;
  /** The ARN of the application provider for this application. */
  applicationProviderArn?: string;
  /** The name of the application. */
  name?: string;
  /** The Amazon Web Services account ID number of the application. */
  applicationAccount?: string;
  /** The ARN of the instance of IAM Identity Center that is configured with this application. */
  instanceArn?: string;
  /** The ARN of the identity store that is connected to the instance of IAM Identity Center. */
  identityStoreArn?: string;
  /** The current status of the application in this instance of IAM Identity Center. */
  status?: Status;
  portalOptions?: PortalOptions;
  /** The description of the application. */
  description?: string;
  /** The date and time when the application was originally created. */
  createdDate?: Date;
  /** The Amazon Web Services Region where the application was created in IAM Identity Center. */
  createdFrom?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSchema: Schema<Application> = s.object<Application>(
  {
    applicationArn: s.optional(s.string()),
    applicationProviderArn: s.optional(s.string()),
    name: s.optional(s.string()),
    applicationAccount: s.optional(s.string()),
    instanceArn: s.optional(s.string()),
    identityStoreArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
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
