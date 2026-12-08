import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRemoveRegionResponseSchema,
  type StatusRemoveRegionResponse,
} from "./status-remove-region-response.js";

export type RemoveRegionResponse = {
  /**
   * The status of the Region after the remove operation. The status is REMOVING when the
   * asynchronous workflow is in progress. The Region record is deleted when the workflow completes.
   */
  status?: StatusRemoveRegionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeRegionResponseSchema: Schema<RemoveRegionResponse> = s.object<RemoveRegionResponse>(
  {
    status: s.optional(s.lazy(() => statusRemoveRegionResponseSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
