import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkConfigurationDetailsSchema,
  type NetworkConfigurationDetails,
} from "./network-configuration-details.js";

export type DescribeIdentityStoreResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /**
   * The Amazon Resource Name (ARN) of the identity store. For example,
   * arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreArn: string;
  networkConfiguration?: NetworkConfigurationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityStoreResponseSchema: Schema<DescribeIdentityStoreResponse> =
  s.object<DescribeIdentityStoreResponse>(
    {
      identityStoreId: s.string(),
      identityStoreArn: s.string(),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationDetailsSchema)),
      _keysMap: {
        identityStoreId: "IdentityStoreId",
        identityStoreArn: "IdentityStoreArn",
        networkConfiguration: "NetworkConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
