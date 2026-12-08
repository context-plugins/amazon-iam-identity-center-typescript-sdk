import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTrustedTokenIssuer = {
  SwbExternalServiceDeleteTrustedTokenIssuer: "SWBExternalService.DeleteTrustedTokenIssuer",
} as const;
export type XAmzTargetDeleteTrustedTokenIssuer =
  | (typeof XAmzTargetDeleteTrustedTokenIssuer)[keyof typeof XAmzTargetDeleteTrustedTokenIssuer]
  | (string & {});

export const xAmzTargetDeleteTrustedTokenIssuerSchema: EnumSchema<XAmzTargetDeleteTrustedTokenIssuer> =
  s.enumOf<XAmzTargetDeleteTrustedTokenIssuer>(XAmzTargetDeleteTrustedTokenIssuer);
