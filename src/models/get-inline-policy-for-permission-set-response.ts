import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInlinePolicyForPermissionSetResponse = {
  /**
   * The inline policy that is attached to the permission set. For Length Constraints, if a valid
   * ARN is provided for a permission set, it is possible for an empty inline policy to be returned.
   */
  inlinePolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInlinePolicyForPermissionSetResponseSchema: Schema<GetInlinePolicyForPermissionSetResponse> =
  s.object<GetInlinePolicyForPermissionSetResponse>(
    {
      inlinePolicy: s.optional(s.string()),
      _keysMap: {
        inlinePolicy: "InlinePolicy",
      },
    },
    { additionalProperties: s.json() },
  );
