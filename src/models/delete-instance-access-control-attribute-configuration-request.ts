import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceAccessControlAttributeConfigurationRequest = {
  /** The ARN of the IAM Identity Center instance under which the operation will be executed. */
  instanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceAccessControlAttributeConfigurationRequestSchema: Schema<DeleteInstanceAccessControlAttributeConfigurationRequest> =
  s.object<DeleteInstanceAccessControlAttributeConfigurationRequest>(
    {
      instanceArn: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
