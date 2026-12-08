import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateInstanceRequest = {
  /** The name of the instance of IAM Identity Center. */
  name?: string;
  /**
   * Specifies a unique, case-sensitive ID that you provide to ensure the idempotency of the
   * request. This lets you safely retry the request without accidentally performing the same
   * operation a second time. Passing the same value to a later call to an operation requires that
   * you also pass the same value for all other parameters. We recommend that you use a UUID type of
   * value. If you don't provide this value, then Amazon Web Services generates a random one for
   * you. If you retry the operation with the same ClientToken, but with different parameters, the
   * retry fails with an IdempotentParameterMismatch
   */
  clientToken?: string;
  /** Specifies tags to be attached to the instance of IAM Identity Center. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceRequestSchema: Schema<CreateInstanceRequest> = s.object<CreateInstanceRequest>(
  {
    name: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      clientToken: "ClientToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
