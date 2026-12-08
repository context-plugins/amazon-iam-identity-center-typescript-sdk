import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusOperationStatusFilterSchema,
  type StatusOperationStatusFilter,
} from "./status-operation-status-filter.js";

export type OperationStatusFilter = {
  /** Filters the list operations result based on the status attribute. */
  status?: StatusOperationStatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationStatusFilterSchema: Schema<OperationStatusFilter> = s.object<OperationStatusFilter>(
  {
    status: s.optional(s.lazy(() => statusOperationStatusFilterSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
