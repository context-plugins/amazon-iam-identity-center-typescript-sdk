import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIdentityStoreRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityStoreRequestSchema: Schema<DescribeIdentityStoreRequest> =
  s.object<DescribeIdentityStoreRequest>(
    {
      identityStoreId: s.string(),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
      },
    },
    { additionalProperties: s.json() },
  );
