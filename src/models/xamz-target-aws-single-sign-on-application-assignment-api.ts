import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnApplicationAssignmentApi = {
  SwbExternalServiceCreateApplicationAssignment: "SWBExternalService.CreateApplicationAssignment",
} as const;
export type XAmzTargetAwsSingleSignOnApplicationAssignmentApi =
  | (typeof XAmzTargetAwsSingleSignOnApplicationAssignmentApi)[keyof typeof XAmzTargetAwsSingleSignOnApplicationAssignmentApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnApplicationAssignmentApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnApplicationAssignmentApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnApplicationAssignmentApi>(
    XAmzTargetAwsSingleSignOnApplicationAssignmentApi,
  );
