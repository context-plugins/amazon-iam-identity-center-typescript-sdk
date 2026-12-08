import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alternateIdentifierSchema, type AlternateIdentifier } from "./alternate-identifier.js";

export type GetGroupIdRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /** Exactly one member is set. */
  alternateIdentifier: AlternateIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupIdRequestSchema: Schema<GetGroupIdRequest> = s.object<GetGroupIdRequest>(
  {
    identityStoreId: s.string(),
    alternateIdentifier: alternateIdentifierSchema,
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      alternateIdentifier: "AlternateIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
