import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApplicationGrant = {
  SwbExternalServiceGetApplicationGrant: "SWBExternalService.GetApplicationGrant",
} as const;
export type XAmzTargetGetApplicationGrant =
  | (typeof XAmzTargetGetApplicationGrant)[keyof typeof XAmzTargetGetApplicationGrant]
  | (string & {});

export const xAmzTargetGetApplicationGrantSchema: EnumSchema<XAmzTargetGetApplicationGrant> =
  s.enumOf<XAmzTargetGetApplicationGrant>(XAmzTargetGetApplicationGrant);
