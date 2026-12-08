import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsSingleSignOnRegionApiSchema,
  type StatusAwsSingleSignOnRegionApi,
} from "./status-aws-single-sign-on-region-api.js";

export type AddRegionResponse = {
  /**
   * The status of the Region after the Add operation. The status is ADDING when the asynchronous
   * workflow is in progress and changes to ACTIVE when complete.
   */
  status?: StatusAwsSingleSignOnRegionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addRegionResponseSchema: Schema<AddRegionResponse> = s.object<AddRegionResponse>(
  {
    status: s.optional(s.lazy(() => statusAwsSingleSignOnRegionApiSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
