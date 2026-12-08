import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDeviceAuthorizationResponse = {
  /** The short-lived code that is used by the device when polling for a session token. */
  deviceCode?: string;
  /** A one-time user verification code. This is needed to authorize an in-use device. */
  userCode?: string;
  /** The URI of the verification page that takes the userCode to authorize the device. */
  verificationUri?: string;
  /**
   * An alternate URL that the client can use to automatically launch a browser. This process skips
   * the manual step in which the user visits the verification page and enters their code.
   */
  verificationUriComplete?: string;
  /** Indicates the number of seconds in which the verification code will become invalid. */
  expiresIn?: number;
  /**
   * Indicates the number of seconds the client must wait between attempts when polling for a
   * session.
   */
  interval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDeviceAuthorizationResponseSchema: Schema<StartDeviceAuthorizationResponse> =
  s.object<StartDeviceAuthorizationResponse>(
    {
      deviceCode: s.optional(s.string()),
      userCode: s.optional(s.string()),
      verificationUri: s.optional(s.string()),
      verificationUriComplete: s.optional(s.string()),
      expiresIn: s.optional(s.int()),
      interval: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
