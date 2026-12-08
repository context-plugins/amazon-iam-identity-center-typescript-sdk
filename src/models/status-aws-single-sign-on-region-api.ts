import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Region after the Add operation. The status is ADDING when the asynchronous
 * workflow is in progress and changes to ACTIVE when complete.
 */
export const StatusAwsSingleSignOnRegionApi = {
  Active: "ACTIVE",
  Adding: "ADDING",
  Removing: "REMOVING",
} as const;
export type StatusAwsSingleSignOnRegionApi =
  | (typeof StatusAwsSingleSignOnRegionApi)[keyof typeof StatusAwsSingleSignOnRegionApi]
  | (string & {});

export const statusAwsSingleSignOnRegionApiSchema: EnumSchema<StatusAwsSingleSignOnRegionApi> =
  s.enumOf<StatusAwsSingleSignOnRegionApi>(StatusAwsSingleSignOnRegionApi);
