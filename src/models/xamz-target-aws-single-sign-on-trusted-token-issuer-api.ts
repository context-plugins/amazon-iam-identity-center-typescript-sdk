import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi = {
  SwbExternalServiceCreateTrustedTokenIssuer: "SWBExternalService.CreateTrustedTokenIssuer",
} as const;
export type XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi =
  | (typeof XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi)[keyof typeof XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi]
  | (string & {});

export const xAmzTargetAwsSingleSignOnTrustedTokenIssuerApiSchema: EnumSchema<XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi> =
  s.enumOf<XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi>(XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi);
