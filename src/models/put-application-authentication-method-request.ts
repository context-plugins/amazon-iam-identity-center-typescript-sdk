import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationMethodSchema, type AuthenticationMethod } from "./authentication-method.js";

export type PutApplicationAuthenticationMethodRequest = {
  /** Specifies the ARN of the application with the authentication method to add or update. */
  applicationArn: string;
  /**
   * Specifies the type of the authentication method that you want to add or update.
   *
   * @default "IAM"
   */
  authenticationMethodType?: "IAM";
  /** Exactly one member is set. */
  authenticationMethod: AuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApplicationAuthenticationMethodRequestSchema: Schema<PutApplicationAuthenticationMethodRequest> =
  s.object<PutApplicationAuthenticationMethodRequest>(
    {
      applicationArn: s.string(),
      authenticationMethodType: s.defaulted(s.literal("IAM"), "IAM"),
      authenticationMethod: authenticationMethodSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        authenticationMethodType: "AuthenticationMethodType",
        authenticationMethod: "AuthenticationMethod",
      },
    },
    { additionalProperties: s.json() },
  );
