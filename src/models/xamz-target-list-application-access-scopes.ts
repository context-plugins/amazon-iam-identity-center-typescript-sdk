import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApplicationAccessScopes = {
  SwbExternalServiceListApplicationAccessScopes: "SWBExternalService.ListApplicationAccessScopes",
} as const;
export type XAmzTargetListApplicationAccessScopes =
  | (typeof XAmzTargetListApplicationAccessScopes)[keyof typeof XAmzTargetListApplicationAccessScopes]
  | (string & {});

export const xAmzTargetListApplicationAccessScopesSchema: EnumSchema<XAmzTargetListApplicationAccessScopes> =
  s.enumOf<XAmzTargetListApplicationAccessScopes>(XAmzTargetListApplicationAccessScopes);
