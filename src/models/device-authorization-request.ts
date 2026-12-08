import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceAuthorizationRequest = {
  /**
   * The unique identifier string for the client that is registered with IAM Identity Center. This
   * value should come from the persisted result of the RegisterClient API operation.
   */
  clientId: string;
  /**
   * A secret string that is generated for the client. This value should come from the persisted
   * result of the RegisterClient API operation.
   */
  clientSecret: string;
  /**
   * The URL for the Amazon Web Services access portal. For more information, see Using the Amazon
   * Web Services access portal in the IAM Identity Center User Guide.
   */
  startUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceAuthorizationRequestSchema: Schema<DeviceAuthorizationRequest> =
  s.object<DeviceAuthorizationRequest>(
    {
      clientId: s.string(),
      clientSecret: s.string(),
      startUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
