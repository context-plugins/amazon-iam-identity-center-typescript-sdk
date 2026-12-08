import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Region after the remove operation. The status is REMOVING when the asynchronous
 * workflow is in progress. The Region record is deleted when the workflow completes.
 */
export const StatusRemoveRegionResponse = {
  Active: "ACTIVE",
  Adding: "ADDING",
  Removing: "REMOVING",
} as const;
export type StatusRemoveRegionResponse =
  | (typeof StatusRemoveRegionResponse)[keyof typeof StatusRemoveRegionResponse]
  | (string & {});

export const statusRemoveRegionResponseSchema: EnumSchema<StatusRemoveRegionResponse> =
  s.enumOf<StatusRemoveRegionResponse>(StatusRemoveRegionResponse);
