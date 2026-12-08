import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterClientResponse = {
  /**
   * The unique identifier string for each client. This client uses this identifier to get
   * authenticated by the service in subsequent calls.
   */
  clientId?: string;
  /**
   * A secret string generated for the client. The client will use this string to get authenticated
   * by the service in subsequent calls.
   */
  clientSecret?: string;
  /** Indicates the time at which the clientId and clientSecret were issued. */
  clientIdIssuedAt?: number;
  /** Indicates the time at which the clientId and clientSecret will become invalid. */
  clientSecretExpiresAt?: number;
  /** An endpoint that the client can use to request authorization. */
  authorizationEndpoint?: string;
  /** An endpoint that the client can use to create tokens. */
  tokenEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerClientResponseSchema: Schema<RegisterClientResponse> = s.object<RegisterClientResponse>(
  {
    clientId: s.optional(s.string()),
    clientSecret: s.optional(s.string()),
    clientIdIssuedAt: s.optional(s.int()),
    clientSecretExpiresAt: s.optional(s.int()),
    authorizationEndpoint: s.optional(s.string()),
    tokenEndpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
