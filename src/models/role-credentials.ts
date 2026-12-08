import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleCredentials = {
  /**
   * The identifier used for the temporary security credentials. For more information, see Using
   * Temporary Security Credentials to Request Access to AWS Resources in the AWS IAM User Guide.
   */
  accessKeyId?: string;
  /**
   * The key that is used to sign the request. For more information, see Using Temporary Security
   * Credentials to Request Access to AWS Resources in the AWS IAM User Guide.
   */
  secretAccessKey?: string;
  /**
   * The token used for temporary credentials. For more information, see Using Temporary Security
   * Credentials to Request Access to AWS Resources in the AWS IAM User Guide.
   */
  sessionToken?: string;
  /** The date on which temporary security credentials expire. */
  expiration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleCredentialsSchema: Schema<RoleCredentials> = s.object<RoleCredentials>(
  {
    accessKeyId: s.optional(s.string()),
    secretAccessKey: s.optional(s.string()),
    sessionToken: s.optional(s.string()),
    expiration: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
