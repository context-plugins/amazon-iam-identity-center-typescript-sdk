import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessControlAttributeSchema, type AccessControlAttribute } from "./access-control-attribute.js";

export type InstanceAccessControlAttributeConfiguration = {
  /**
   * Lists the attributes that are configured for ABAC in the specified IAM Identity Center
   * instance.
   */
  accessControlAttributes: AccessControlAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAccessControlAttributeConfigurationSchema: Schema<InstanceAccessControlAttributeConfiguration> =
  s.object<InstanceAccessControlAttributeConfiguration>(
    {
      accessControlAttributes: s.array(s.lazy(() => accessControlAttributeSchema)),
      _keysMap: {
        accessControlAttributes: "AccessControlAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
