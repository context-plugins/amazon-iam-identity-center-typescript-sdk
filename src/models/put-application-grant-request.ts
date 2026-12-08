import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grantTypePutApplicationGrantRequestSchema,
  type GrantTypePutApplicationGrantRequest,
} from "./grant-type-put-application-grant-request.js";
import { grantSchema, type Grant } from "./grant.js";

export type PutApplicationGrantRequest = {
  /** Specifies the ARN of the application to update. */
  applicationArn: string;
  /** Specifies the type of grant to update. */
  grantType: GrantTypePutApplicationGrantRequest;
  /** Exactly one member is set. */
  grant: Grant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putApplicationGrantRequestSchema: Schema<PutApplicationGrantRequest> =
  s.object<PutApplicationGrantRequest>(
    {
      applicationArn: s.string(),
      grantType: grantTypePutApplicationGrantRequestSchema,
      grant: grantSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        grantType: "GrantType",
        grant: "Grant",
      },
    },
    { additionalProperties: s.json() },
  );
