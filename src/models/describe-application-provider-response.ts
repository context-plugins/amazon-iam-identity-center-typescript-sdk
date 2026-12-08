import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayDataSchema, type DisplayData } from "./display-data.js";
import {
  federationProtocolDescribeApplicationProviderResponseSchema,
  type FederationProtocolDescribeApplicationProviderResponse,
} from "./federation-protocol-describe-application-provider-response.js";
import { resourceServerConfigSchema, type ResourceServerConfig } from "./resource-server-config.js";

export type DescribeApplicationProviderResponse = {
  /** The ARN of the application provider. */
  applicationProviderArn: string;
  /** The protocol used to federate to the application provider. */
  federationProtocol?: FederationProtocolDescribeApplicationProviderResponse;
  displayData?: DisplayData;
  resourceServerConfig?: ResourceServerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationProviderResponseSchema: Schema<DescribeApplicationProviderResponse> =
  s.object<DescribeApplicationProviderResponse>(
    {
      applicationProviderArn: s.string(),
      federationProtocol: s.optional(
        s.lazy(() => federationProtocolDescribeApplicationProviderResponseSchema),
      ),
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
