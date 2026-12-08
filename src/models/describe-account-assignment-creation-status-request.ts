import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccountAssignmentCreationStatusRequest = {
  /**
   * The ARN of the IAM Identity Center instance under which the operation will be executed. For
   * more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces in the Amazon Web Services General Reference.
   */
  instanceArn: string;
  /** The identifier that is used to track the request operation progress. */
  accountAssignmentCreationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAssignmentCreationStatusRequestSchema: Schema<DescribeAccountAssignmentCreationStatusRequest> =
  s.object<DescribeAccountAssignmentCreationStatusRequest>(
    {
      instanceArn: s.string(),
      accountAssignmentCreationRequestId: s.string(),
      _keysMap: {
        instanceArn: "InstanceArn",
        accountAssignmentCreationRequestId: "AccountAssignmentCreationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
