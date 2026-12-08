import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleCredentialsSchema, type RoleCredentials } from "./role-credentials.js";

export type GetRoleCredentialsResponse = {
  roleCredentials?: RoleCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoleCredentialsResponseSchema: Schema<GetRoleCredentialsResponse> =
  s.object<GetRoleCredentialsResponse>(
    {
      roleCredentials: s.optional(s.lazy(() => roleCredentialsSchema)),
    },
    { additionalProperties: s.json() },
  );
