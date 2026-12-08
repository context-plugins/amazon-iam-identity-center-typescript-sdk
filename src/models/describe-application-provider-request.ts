import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeApplicationProviderRequest = {
  /** Specifies the ARN of the application provider for which you want details. */
  applicationProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationProviderRequestSchema: Schema<DescribeApplicationProviderRequest> =
  s.object<DescribeApplicationProviderRequest>(
    {
      applicationProviderArn: s.string(),
      _keysMap: {
        applicationProviderArn: "ApplicationProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
