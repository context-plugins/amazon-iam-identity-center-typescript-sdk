import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signInOptionsSchema, type SignInOptions } from "./sign-in-options.js";

export type UpdateApplicationPortalOptions = {
  signInOptions?: SignInOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationPortalOptionsSchema: Schema<UpdateApplicationPortalOptions> =
  s.object<UpdateApplicationPortalOptions>(
    {
      signInOptions: s.optional(s.lazy(() => signInOptionsSchema)),
      _keysMap: {
        signInOptions: "SignInOptions",
      },
    },
    { additionalProperties: s.json() },
  );
