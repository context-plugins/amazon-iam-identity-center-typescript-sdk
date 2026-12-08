import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleInfoSchema, type RoleInfo } from "./role-info.js";

export type ListAccountRolesResponse = {
  /** The page token client that is used to retrieve the list of accounts. */
  nextToken?: string;
  /**
   * A paginated response with the list of roles and the next token if more results are available.
   */
  roleList?: RoleInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountRolesResponseSchema: Schema<ListAccountRolesResponse> =
  s.object<ListAccountRolesResponse>(
    {
      nextToken: s.optional(s.string()),
      roleList: s.optional(s.array(s.lazy(() => roleInfoSchema))),
    },
    { additionalProperties: s.json() },
  );
