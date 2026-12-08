import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAssignmentOperationStatusSchema,
  type AccountAssignmentOperationStatus,
} from "./account-assignment-operation-status.js";

export type CreateAccountAssignmentResponse = {
  accountAssignmentCreationStatus?: AccountAssignmentOperationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccountAssignmentResponseSchema: Schema<CreateAccountAssignmentResponse> =
  s.object<CreateAccountAssignmentResponse>(
    {
      accountAssignmentCreationStatus: s.optional(s.lazy(() => accountAssignmentOperationStatusSchema)),
      _keysMap: {
        accountAssignmentCreationStatus: "AccountAssignmentCreationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
