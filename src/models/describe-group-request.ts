import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGroupRequest = {
  /**
   * The globally unique identifier for the identity store, such as d-1234567890. In this example,
   * d- is a fixed prefix, and 1234567890 is a randomly generated string that contains numbers and
   * lower case letters. This value is generated at the time that a new identity store is created.
   * You can specify the identity store by ID or by Amazon Resource Name (ARN). For example,
   * identity store ID d-1234567890 or identity store ARN
   * arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * The identifier for a group in the identity store. You can specify the group by ID or by Amazon
   * Resource Name (ARN). For example, group ID a1b2c3d4-5678-90ab-cdef-EXAMPLE22222 or group ARN
   * arn:aws:identitystore:::group/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222.
   */
  groupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGroupRequestSchema: Schema<DescribeGroupRequest> = s.object<DescribeGroupRequest>(
  {
    identityStoreId: s.string(),
    groupId: s.string(),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      groupId: "GroupId",
    },
  },
  { additionalProperties: s.json() },
);
