import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeInstanceRequest = {
  /** The ARN of the instance of IAM Identity Center under which the operation will run. */
  instanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceRequestSchema: Schema<DescribeInstanceRequest> =
  s.object<DescribeInstanceRequest>(
    {
      instanceArn: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
