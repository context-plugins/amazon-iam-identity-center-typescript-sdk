import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApplicationAssignmentConfiguration = {
  SwbExternalServiceGetApplicationAssignmentConfiguration:
    "SWBExternalService.GetApplicationAssignmentConfiguration",
} as const;
export type XAmzTargetGetApplicationAssignmentConfiguration =
  | (typeof XAmzTargetGetApplicationAssignmentConfiguration)[keyof typeof XAmzTargetGetApplicationAssignmentConfiguration]
  | (string & {});

export const xAmzTargetGetApplicationAssignmentConfigurationSchema: EnumSchema<XAmzTargetGetApplicationAssignmentConfiguration> =
  s.enumOf<XAmzTargetGetApplicationAssignmentConfiguration>(XAmzTargetGetApplicationAssignmentConfiguration);
