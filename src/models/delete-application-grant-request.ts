import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantTypeSchema, type GrantType } from "./grant-type.js";

export type DeleteApplicationGrantRequest = {
  /** Specifies the ARN of the application with the grant to delete. */
  applicationArn: string;
  /** Specifies the type of grant to delete from the application. */
  grantType: GrantType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApplicationGrantRequestSchema: Schema<DeleteApplicationGrantRequest> =
  s.object<DeleteApplicationGrantRequest>(
    {
      applicationArn: s.string(),
      grantType: grantTypeSchema,
      _keysMap: {
        applicationArn: "ApplicationArn",
        grantType: "GrantType",
      },
    },
    { additionalProperties: s.json() },
  );
