import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationGrants = {
  SwbExternalServiceListApplicationGrants: "SWBExternalService.ListApplicationGrants",
} as const;
export type XAmzTargetListApplicationGrants =
  | (typeof XAmzTargetListApplicationGrants)[keyof typeof XAmzTargetListApplicationGrants]
  | (string & {});

export const xAmzTargetListApplicationGrantsSchema: EnumSchema<XAmzTargetListApplicationGrants> =
  s.enumOf<XAmzTargetListApplicationGrants>(XAmzTargetListApplicationGrants);
