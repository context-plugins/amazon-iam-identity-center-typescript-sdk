import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApplicationGrant = {
  SwbExternalServiceDeleteApplicationGrant: "SWBExternalService.DeleteApplicationGrant",
} as const;
export type XAmzTargetDeleteApplicationGrant =
  | (typeof XAmzTargetDeleteApplicationGrant)[keyof typeof XAmzTargetDeleteApplicationGrant]
  | (string & {});

export const xAmzTargetDeleteApplicationGrantSchema: EnumSchema<XAmzTargetDeleteApplicationGrant> =
  s.enumOf<XAmzTargetDeleteApplicationGrant>(XAmzTargetDeleteApplicationGrant);
