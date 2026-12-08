import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAssignmentOperationStatusSchema,
  type AccountAssignmentOperationStatus,
} from "./account-assignment-operation-status.js";

export type DescribeAccountAssignmentDeletionStatusResponse = {
  accountAssignmentDeletionStatus?: AccountAssignmentOperationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAssignmentDeletionStatusResponseSchema: Schema<DescribeAccountAssignmentDeletionStatusResponse> =
  s.object<DescribeAccountAssignmentDeletionStatusResponse>(
    {
      accountAssignmentDeletionStatus: s.optional(s.lazy(() => accountAssignmentOperationStatusSchema)),
      _keysMap: {
        accountAssignmentDeletionStatus: "AccountAssignmentDeletionStatus",
      },
    },
    { additionalProperties: s.json() },
  );
