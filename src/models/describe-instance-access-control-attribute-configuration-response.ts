import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceAccessControlAttributeConfigurationSchema,
  type InstanceAccessControlAttributeConfiguration,
} from "./instance-access-control-attribute-configuration.js";
import {
  statusDescribeInstanceAccessControlAttributeConfigurationResponseSchema,
  type StatusDescribeInstanceAccessControlAttributeConfigurationResponse,
} from "./status-describe-instance-access-control-attribute-configuration-response.js";

export type DescribeInstanceAccessControlAttributeConfigurationResponse = {
  /** The status of the attribute configuration process. */
  status?: StatusDescribeInstanceAccessControlAttributeConfigurationResponse;
  /** Provides more details about the current status of the specified attribute. */
  statusReason?: string;
  instanceAccessControlAttributeConfiguration?: InstanceAccessControlAttributeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceAccessControlAttributeConfigurationResponseSchema: Schema<DescribeInstanceAccessControlAttributeConfigurationResponse> =
  s.object<DescribeInstanceAccessControlAttributeConfigurationResponse>(
    {
      status: s.optional(
        s.lazy(() => statusDescribeInstanceAccessControlAttributeConfigurationResponseSchema),
      ),
      statusReason: s.optional(s.string()),
      instanceAccessControlAttributeConfiguration: s.optional(
        s.lazy(() => instanceAccessControlAttributeConfigurationSchema),
      ),
      _keysMap: {
        status: "Status",
        statusReason: "StatusReason",
        instanceAccessControlAttributeConfiguration: "InstanceAccessControlAttributeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
