import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachedManagedPolicy = {
  /** The name of the Amazon Web Services managed policy. */
  name?: string;
  /**
   * The ARN of the Amazon Web Services managed policy. For more information about ARNs, see Amazon
   * Resource Names (ARNs) and Amazon Web Services Service Namespaces in the Amazon Web Services
   * General Reference.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedManagedPolicySchema: Schema<AttachedManagedPolicy> = s.object<AttachedManagedPolicy>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
