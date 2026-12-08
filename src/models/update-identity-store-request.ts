import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";

export type UpdateIdentityStoreRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  networkConfiguration?: NetworkConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIdentityStoreRequestSchema: Schema<UpdateIdentityStoreRequest> =
  s.object<UpdateIdentityStoreRequest>(
    {
      identityStoreId: s.string(),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        networkConfiguration: "NetworkConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
