import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApplicationAccessScope = {
  SwbExternalServiceDeleteApplicationAccessScope: "SWBExternalService.DeleteApplicationAccessScope",
} as const;
export type XAmzTargetDeleteApplicationAccessScope =
  | (typeof XAmzTargetDeleteApplicationAccessScope)[keyof typeof XAmzTargetDeleteApplicationAccessScope]
  | (string & {});

export const xAmzTargetDeleteApplicationAccessScopeSchema: EnumSchema<XAmzTargetDeleteApplicationAccessScope> =
  s.enumOf<XAmzTargetDeleteApplicationAccessScope>(XAmzTargetDeleteApplicationAccessScope);
