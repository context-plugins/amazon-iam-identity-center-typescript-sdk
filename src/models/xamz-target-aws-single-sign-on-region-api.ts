import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnRegionApi = {
  SwbExternalServiceAddRegion: "SWBExternalService.AddRegion",
} as const;
export type XAmzTargetAwsSingleSignOnRegionApi =
  | (typeof XAmzTargetAwsSingleSignOnRegionApi)[keyof typeof XAmzTargetAwsSingleSignOnRegionApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnRegionApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnRegionApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnRegionApi>(XAmzTargetAwsSingleSignOnRegionApi);
