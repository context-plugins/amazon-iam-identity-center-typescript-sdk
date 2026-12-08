import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateInstanceResponse = {
  /**
   * The ARN of the instance of IAM Identity Center under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceResponseSchema: Schema<CreateInstanceResponse> = s.object<CreateInstanceResponse>(
  {
    instanceArn: s.optional(s.string()),
    _keysMap: {
      instanceArn: "InstanceArn",
    },
  },
  { additionalProperties: s.json() },
);
