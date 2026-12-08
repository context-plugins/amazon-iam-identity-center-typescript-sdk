import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeInstanceAccessControlAttributeConfigurationRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceAccessControlAttributeConfigurationRequestSchema: Schema<DescribeInstanceAccessControlAttributeConfigurationRequest> =
  s.object<DescribeInstanceAccessControlAttributeConfigurationRequest>(
    {
      instanceArn: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
