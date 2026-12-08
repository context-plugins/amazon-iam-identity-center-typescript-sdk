import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApplicationAuthenticationMethodsRequest = {
  /** Specifies the ARN of the application with the authentication methods you want to list. */
  applicationArn: string;
  /**
   * Specifies that you want to receive the next page of results. Valid only if you received a
   * NextToken response in the previous request. If you did, it indicates that more output is
   * available. Set this parameter to the value provided by the previous call's NextToken response
   * to request the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationAuthenticationMethodsRequestSchema: Schema<ListApplicationAuthenticationMethodsRequest> =
  s.object<ListApplicationAuthenticationMethodsRequest>(
    {
      applicationArn: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationArn: "ApplicationArn",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
