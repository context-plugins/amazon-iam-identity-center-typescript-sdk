import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApplicationAuthenticationMethodRequest = {
  /** Specifies the ARN of the application with the authentication method to delete. */
  applicationArn: string;
  /** Specifies the authentication method type to delete from the application. @default "IAM" */
  authenticationMethodType?: "IAM";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationAuthenticationMethodRequestSchema: Schema<DeleteApplicationAuthenticationMethodRequest> =
  s.object<DeleteApplicationAuthenticationMethodRequest>(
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
