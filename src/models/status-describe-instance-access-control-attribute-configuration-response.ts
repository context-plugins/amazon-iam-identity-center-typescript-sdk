import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the attribute configuration process. */
export const StatusDescribeInstanceAccessControlAttributeConfigurationResponse = {
  Enabled: "ENABLED",
  CreationInProgress: "CREATION_IN_PROGRESS",
  CreationFailed: "CREATION_FAILED",
} as const;
export type StatusDescribeInstanceAccessControlAttributeConfigurationResponse =
  | (typeof StatusDescribeInstanceAccessControlAttributeConfigurationResponse)[keyof typeof StatusDescribeInstanceAccessControlAttributeConfigurationResponse]
  | (string & {});

export const statusDescribeInstanceAccessControlAttributeConfigurationResponseSchema: EnumSchema<StatusDescribeInstanceAccessControlAttributeConfigurationResponse> =
  s.enumOf<StatusDescribeInstanceAccessControlAttributeConfigurationResponse>(
    StatusDescribeInstanceAccessControlAttributeConfigurationResponse,
  );
