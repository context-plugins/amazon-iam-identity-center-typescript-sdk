import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountInfoSchema, type AccountInfo } from "./account-info.js";

export type ListAccountsResponse = {
  /** The page token client that is used to retrieve the list of accounts. */
  nextToken?: string;
  /**
   * A paginated response with the list of account information and the next token if more results
   * are available.
   */
  accountList?: AccountInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountsResponseSchema: Schema<ListAccountsResponse> = s.object<ListAccountsResponse>(
  {
    nextToken: s.optional(s.string()),
    accountList: s.optional(s.array(s.lazy(() => accountInfoSchema))),
  },
  { additionalProperties: s.json() },
);
