import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type MemberId = {
  /**
   * The identifier for a user in the identity store. You can specify the user by ID or by Amazon
   * Resource Name (ARN). For example, user ID a1b2c3d4-5678-90ab-cdef-EXAMPLE11111 or user ARN
   * arn:aws:identitystore:::user/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111.
   */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberIdSchema: Schema<MemberId> = s.object<MemberId>(
  {
    userId: s.optional(s.string()),
    _keysMap: {
      userId: "UserId",
    },
  },
  { additionalProperties: s.json() },
);
