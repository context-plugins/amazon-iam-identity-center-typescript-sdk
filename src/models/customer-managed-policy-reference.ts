import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerManagedPolicyReference = {
  /**
   * The name of the IAM policy that you have configured in each account where you want to deploy
   * your permission set.
   */
  name: string;
  /**
   * The path to the IAM policy that you have configured in each account where you want to deploy
   * your permission set. The default is /. For more information, see Friendly names and paths in
   * the IAM User Guide.
   */
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerManagedPolicyReferenceSchema: Schema<CustomerManagedPolicyReference> =
  s.object<CustomerManagedPolicyReference>(
    {
      name: s.string(),
      path: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        path: "Path",
      },
    },
    { additionalProperties: s.json() },
  );
