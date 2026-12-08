import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This determines how IAM Identity Center navigates the user to the target application. It can be
 * one of the following values: APPLICATION: IAM Identity Center redirects the customer to the
 * configured ApplicationUrl. IDENTITY_CENTER: IAM Identity Center uses SAML identity-provider
 * initiated authentication to sign the customer directly into a SAML-based application.
 */
export const Origin = {
  IdentityCenter: "IDENTITY_CENTER",
  Application: "APPLICATION",
} as const;
export type Origin = (typeof Origin)[keyof typeof Origin] | (string & {});

export const originSchema: EnumSchema<Origin> = s.enumOf<Origin>(Origin);
