import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationProviders = {
  SwbExternalServiceListApplicationProviders: "SWBExternalService.ListApplicationProviders",
} as const;
export type XAmzTargetListApplicationProviders =
  | (typeof XAmzTargetListApplicationProviders)[keyof typeof XAmzTargetListApplicationProviders]
  | (string & {});

export const xAmzTargetListApplicationProvidersSchema: EnumSchema<XAmzTargetListApplicationProviders> =
  s.enumOf<XAmzTargetListApplicationProviders>(XAmzTargetListApplicationProviders);
