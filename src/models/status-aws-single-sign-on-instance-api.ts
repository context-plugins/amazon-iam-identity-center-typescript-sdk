import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the instance. */
export const StatusAwsSingleSignOnInstanceApi = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Active: "ACTIVE",
} as const;
export type StatusAwsSingleSignOnInstanceApi =
  | (typeof StatusAwsSingleSignOnInstanceApi)[keyof typeof StatusAwsSingleSignOnInstanceApi]
  | (string & {});

export const statusAwsSingleSignOnInstanceApiSchema: EnumSchema<StatusAwsSingleSignOnInstanceApi> =
  s.enumOf<StatusAwsSingleSignOnInstanceApi>(StatusAwsSingleSignOnInstanceApi);
