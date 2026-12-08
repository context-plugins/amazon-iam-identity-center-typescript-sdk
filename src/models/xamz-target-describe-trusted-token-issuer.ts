import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTrustedTokenIssuer = {
  SwbExternalServiceDescribeTrustedTokenIssuer: "SWBExternalService.DescribeTrustedTokenIssuer",
} as const;
export type XAmzTargetDescribeTrustedTokenIssuer =
  | (typeof XAmzTargetDescribeTrustedTokenIssuer)[keyof typeof XAmzTargetDescribeTrustedTokenIssuer]
  | (string & {});

export const xAmzTargetDescribeTrustedTokenIssuerSchema: EnumSchema<XAmzTargetDescribeTrustedTokenIssuer> =
  s.enumOf<XAmzTargetDescribeTrustedTokenIssuer>(XAmzTargetDescribeTrustedTokenIssuer);
