import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  principalTypeAwsSingleSignOnOperationsApiSchema,
  type PrincipalTypeAwsSingleSignOnOperationsApi,
} from "./principal-type-aws-single-sign-on-operations-api.js";

export type AccountAssignmentForPrincipal = {
  /** The account ID number of the Amazon Web Services account. */
  accountId?: string;
  /**
   * The ARN of the IAM Identity Center permission set assigned to this principal for this Amazon
   * Web Services account.
   */
  permissionSetArn?: string;
  /** The ID of the principal. */
  principalId?: string;
  /** The type of the principal. */
  principalType?: PrincipalTypeAwsSingleSignOnOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAssignmentForPrincipalSchema: Schema<AccountAssignmentForPrincipal> =
  s.object<AccountAssignmentForPrincipal>(
    {
      accountId: s.optional(s.string()),
      permissionSetArn: s.optional(s.string()),
      principalId: s.optional(s.string()),
      principalType: s.optional(s.lazy(() => principalTypeAwsSingleSignOnOperationsApiSchema)),
      _keysMap: {
        accountId: "AccountId",
        permissionSetArn: "PermissionSetArn",
        principalId: "PrincipalId",
        principalType: "PrincipalType",
      },
    },
    { additionalProperties: s.json() },
  );
