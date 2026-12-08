import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateUserResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a user in the identity store. */
  userId: string;
  /**
   * The Amazon Resource Name (ARN) of the user in the identity store. For example,
   * arn:aws:identitystore:::user/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111.
   */
  userArn: string;
  /** The revision of the user after the requested update is applied. */
  revision: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserResponseSchema: Schema<UpdateUserResponse> = s.object<UpdateUserResponse>(
  {
    identityStoreId: s.string(),
    userId: s.string(),
    userArn: s.string(),
    revision: s.string(),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      userId: "UserId",
      userArn: "UserArn",
      revision: "Revision",
    },
  },
  { additionalProperties: s.json() },
);
