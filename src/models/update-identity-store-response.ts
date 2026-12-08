import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIdentityStoreResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /**
   * The Amazon Resource Name (ARN) of the identity store. For example,
   * arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIdentityStoreResponseSchema: Schema<UpdateIdentityStoreResponse> =
  s.object<UpdateIdentityStoreResponse>(
    {
      identityStoreId: s.string(),
      identityStoreArn: s.string(),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        identityStoreArn: "IdentityStoreArn",
      },
    },
    { additionalProperties: s.json() },
  );
