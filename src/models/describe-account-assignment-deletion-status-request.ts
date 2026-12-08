import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccountAssignmentDeletionStatusRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The identifier that is used to track the request operation progress. */
  accountAssignmentDeletionRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAssignmentDeletionStatusRequestSchema: Schema<DescribeAccountAssignmentDeletionStatusRequest> =
  s.object<DescribeAccountAssignmentDeletionStatusRequest>(
    {
      instanceArn: s.string(),
      accountAssignmentDeletionRequestId: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        accountAssignmentDeletionRequestId: "AccountAssignmentDeletionRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
