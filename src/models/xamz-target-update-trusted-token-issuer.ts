import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTrustedTokenIssuer = {
  SwbExternalServiceUpdateTrustedTokenIssuer: "SWBExternalService.UpdateTrustedTokenIssuer",
} as const;
export type XAmzTargetUpdateTrustedTokenIssuer =
  | (typeof XAmzTargetUpdateTrustedTokenIssuer)[keyof typeof XAmzTargetUpdateTrustedTokenIssuer]
  | (string & {});

export const xAmzTargetUpdateTrustedTokenIssuerSchema: EnumSchema<XAmzTargetUpdateTrustedTokenIssuer> =
  s.enumOf<XAmzTargetUpdateTrustedTokenIssuer>(XAmzTargetUpdateTrustedTokenIssuer);
