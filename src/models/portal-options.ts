import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signInOptionsSchema, type SignInOptions } from "./sign-in-options.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

export type PortalOptions = {
  signInOptions?: SignInOptions;
  /** Indicates whether this application is visible in the access portal. */
  visibility?: Visibility;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalOptionsSchema: Schema<PortalOptions> = s.object<PortalOptions>(
  {
    signInOptions: s.optional(s.lazy(() => signInOptionsSchema)),
    visibility: s.optional(s.lazy(() => visibilitySchema)),
    _keysMap: {
      signInOptions: "SignInOptions",
      visibility: "Visibility",
    },
  },
  { additionalProperties: s.json() },
);
