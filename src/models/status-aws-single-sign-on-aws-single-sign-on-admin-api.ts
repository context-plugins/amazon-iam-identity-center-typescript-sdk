import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the permission set provisioning process. */
export const StatusAwsSingleSignOnAwsSingleSignOnAdminApi = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type StatusAwsSingleSignOnAwsSingleSignOnAdminApi =
  | (typeof StatusAwsSingleSignOnAwsSingleSignOnAdminApi)[keyof typeof StatusAwsSingleSignOnAwsSingleSignOnAdminApi]
  | (string & {});

export const statusAwsSingleSignOnAwsSingleSignOnAdminApiSchema: EnumSchema<StatusAwsSingleSignOnAwsSingleSignOnAdminApi> =
  s.enumOf<StatusAwsSingleSignOnAwsSingleSignOnAdminApi>(StatusAwsSingleSignOnAwsSingleSignOnAdminApi);
