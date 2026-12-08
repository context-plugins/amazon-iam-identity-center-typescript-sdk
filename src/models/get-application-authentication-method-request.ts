import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationAuthenticationMethodRequest = {
  /** Specifies the ARN of the application. */
  applicationArn: string;
  /** Specifies the type of authentication method for which you want details. @default "IAM" */
  authenticationMethodType?: "IAM";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationAuthenticationMethodRequestSchema: Schema<GetApplicationAuthenticationMethodRequest> =
  s.object<GetApplicationAuthenticationMethodRequest>(
    {
      applicationArn: s.string(),
      authenticationMethodType: s.defaulted(s.literal("IAM"), "IAM"),
      _keysMap: {
        applicationArn: "ApplicationArn",
        authenticationMethodType: "AuthenticationMethodType",
      },
    },
    { additionalProperties: s.json() },
  );
