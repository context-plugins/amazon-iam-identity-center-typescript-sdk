import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutApplicationAssignmentConfiguration = {
  SwbExternalServicePutApplicationAssignmentConfiguration:
    "SWBExternalService.PutApplicationAssignmentConfiguration",
} as const;
export type XAmzTargetPutApplicationAssignmentConfiguration =
  | (typeof XAmzTargetPutApplicationAssignmentConfiguration)[keyof typeof XAmzTargetPutApplicationAssignmentConfiguration]
  | (string & {});

export const xAmzTargetPutApplicationAssignmentConfigurationSchema: EnumSchema<XAmzTargetPutApplicationAssignmentConfiguration> =
  s.enumOf<XAmzTargetPutApplicationAssignmentConfiguration>(XAmzTargetPutApplicationAssignmentConfiguration);
