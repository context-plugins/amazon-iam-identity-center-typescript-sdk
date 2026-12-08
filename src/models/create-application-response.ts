import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApplicationResponse = {
  /** Specifies the ARN of the application. */
  applicationArn?: string;
  /**
   * The ARN of the instance of IAM Identity Center under which the operation will run. For more
   * information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn?: string;
  /** The ARN of the identity store that is connected to the instance of IAM Identity Center. */
  identityStoreArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      applicationArn: s.optional(s.string()),
      instanceArn: s.optional(s.string()),
      identityStoreArn: s.optional(s.string()),
      _keysMap: {
        applicationArn: "ApplicationArn",
        instanceArn: "InstanceArn",
        identityStoreArn: "IdentityStoreArn",
      },
    },
    { additionalProperties: s.json() },
  );
