import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceAccessControlAttributeConfigurationSchema,
  type InstanceAccessControlAttributeConfiguration,
} from "./instance-access-control-attribute-configuration.js";

export type UpdateInstanceAccessControlAttributeConfigurationRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  instanceAccessControlAttributeConfiguration: InstanceAccessControlAttributeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceAccessControlAttributeConfigurationRequestSchema: Schema<UpdateInstanceAccessControlAttributeConfigurationRequest> =
  s.object<UpdateInstanceAccessControlAttributeConfigurationRequest>(
    {
      instanceArn: s.string(),
      instanceAccessControlAttributeConfiguration: instanceAccessControlAttributeConfigurationSchema,
      _keysMap: {
        instanceArn: "InstanceArn",
        instanceAccessControlAttributeConfiguration: "InstanceAccessControlAttributeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
