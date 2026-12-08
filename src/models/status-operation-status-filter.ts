import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the list operations result based on the status attribute. */
export const StatusOperationStatusFilter = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type StatusOperationStatusFilter =
  | (typeof StatusOperationStatusFilter)[keyof typeof StatusOperationStatusFilter]
  | (string & {});

export const statusOperationStatusFilterSchema: EnumSchema<StatusOperationStatusFilter> =
  s.enumOf<StatusOperationStatusFilter>(StatusOperationStatusFilter);
