import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplications = {
  SwbExternalServiceListApplications: "SWBExternalService.ListApplications",
} as const;
export type XAmzTargetListApplications =
  | (typeof XAmzTargetListApplications)[keyof typeof XAmzTargetListApplications]
  | (string & {});

export const xAmzTargetListApplicationsSchema: EnumSchema<XAmzTargetListApplications> =
  s.enumOf<XAmzTargetListApplications>(XAmzTargetListApplications);
