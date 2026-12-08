import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grantTypeGetApplicationGrantRequestSchema,
  type GrantTypeGetApplicationGrantRequest,
} from "./grant-type-get-application-grant-request.js";

export type GetApplicationGrantRequest = {
  /** Specifies the ARN of the application that contains the grant. */
  applicationArn: string;
  /** Specifies the type of grant. */
  grantType: GrantTypeGetApplicationGrantRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationGrantRequestSchema: Schema<GetApplicationGrantRequest> =
  s.object<GetApplicationGrantRequest>(
    {
      applicationArn: s.string(),
      grantType: grantTypeGetApplicationGrantRequestSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        grantType: "GrantType",
      },
    },
    { additionalProperties: s.json() },
  );
