import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAssignmentOperationStatusMetadataSchema,
  type AccountAssignmentOperationStatusMetadata,
} from "./account-assignment-operation-status-metadata.js";

export type ListAccountAssignmentCreationStatusResponse = {
  /** The status object for the account assignment creation operation. */
  accountAssignmentsCreationStatus?: AccountAssignmentOperationStatusMetadata[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssignmentCreationStatusResponseSchema: Schema<ListAccountAssignmentCreationStatusResponse> =
  s.object<ListAccountAssignmentCreationStatusResponse>(
    {
      accountAssignmentsCreationStatus: s.optional(
        s.array(s.lazy(() => accountAssignmentOperationStatusMetadataSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountAssignmentsCreationStatus: "AccountAssignmentsCreationStatus",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
