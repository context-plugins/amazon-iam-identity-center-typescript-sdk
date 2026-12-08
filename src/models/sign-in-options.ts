import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originSchema, type Origin } from "./origin.js";

export type SignInOptions = {
  /**
   * This determines how IAM Identity Center navigates the user to the target application. It can be
   * one of the following values: APPLICATION: IAM Identity Center redirects the customer to the
   * configured ApplicationUrl. IDENTITY_CENTER: IAM Identity Center uses SAML identity-provider
   * initiated authentication to sign the customer directly into a SAML-based application.
   */
  origin: Origin;
  /**
   * The URL that accepts authentication requests for an application. This is a required parameter
   * if the Origin parameter is APPLICATION.
   */
  applicationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signInOptionsSchema: Schema<SignInOptions> = s.object<SignInOptions>(
  {
    origin: originSchema,
    applicationUrl: s.optional(s.string()),
    _keysMap: {
      origin: "Origin",
      applicationUrl: "ApplicationUrl",
    },
  },
  { additionalProperties: s.json() },
);
