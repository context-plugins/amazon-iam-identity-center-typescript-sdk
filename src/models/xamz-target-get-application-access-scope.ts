import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApplicationAccessScope = {
  SwbExternalServiceGetApplicationAccessScope: "SWBExternalService.GetApplicationAccessScope",
} as const;
export type XAmzTargetGetApplicationAccessScope =
  | (typeof XAmzTargetGetApplicationAccessScope)[keyof typeof XAmzTargetGetApplicationAccessScope]
  | (string & {});

export const xAmzTargetGetApplicationAccessScopeSchema: EnumSchema<XAmzTargetGetApplicationAccessScope> =
  s.enumOf<XAmzTargetGetApplicationAccessScope>(XAmzTargetGetApplicationAccessScope);
