import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupMembershipExistenceResultSchema,
  type GroupMembershipExistenceResult,
} from "./group-membership-existence-result.js";

export type IsMemberInGroupsResponse = {
  /** A list containing the results of membership existence checks. */
  results: GroupMembershipExistenceResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const isMemberInGroupsResponseSchema: Schema<IsMemberInGroupsResponse> =
  s.object<IsMemberInGroupsResponse>(
    {
      results: s.array(s.lazy(() => groupMembershipExistenceResultSchema)),
      _keysMap: {
        results: "Results",
      },
    },
    { additionalProperties: s.json() },
  );
