import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayDataSchema, type DisplayData } from "./display-data.js";
import { federationProtocolSchema, type FederationProtocol } from "./federation-protocol.js";
import { resourceServerConfigSchema, type ResourceServerConfig } from "./resource-server-config.js";

export type ApplicationProvider = {
  /** The ARN of the application provider. */
  applicationProviderArn: string;
  /** The protocol that the application provider uses to perform federation. */
  federationProtocol?: FederationProtocol;
  displayData?: DisplayData;
  resourceServerConfig?: ResourceServerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationProviderSchema: Schema<ApplicationProvider> = s.object<ApplicationProvider>(
  {
    applicationProviderArn: s.string(),
    federationProtocol: s.optional(s.lazy(() => federationProtocolSchema)),
    displayData: s.optional(s.lazy(() => displayDataSchema)),
    resourceServerConfig: s.optional(s.lazy(() => resourceServerConfigSchema)),
    _keysMap: {
      applicationProviderArn: "ApplicationProviderArn",
      federationProtocol: "FederationProtocol",
      displayData: "DisplayData",
      resourceServerConfig: "ResourceServerConfig",
    },
  },
  { additionalProperties: s.json() },
);
