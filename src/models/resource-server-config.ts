import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceServerScopeDetailsSchema,
  type ResourceServerScopeDetails,
} from "./resource-server-scope-details.js";

export type ResourceServerConfig = {
  /**
   * A list of the IAM Identity Center access scopes that are associated with this resource server.
   */
  scopes?: Record<string, ResourceServerScopeDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceServerConfigSchema: Schema<ResourceServerConfig> = s.object<ResourceServerConfig>(
  {
    scopes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => resourceServerScopeDetailsSchema),
      ),
    ),
    _keysMap: {
      scopes: "Scopes",
    },
  },
  { additionalProperties: s.json() },
);
