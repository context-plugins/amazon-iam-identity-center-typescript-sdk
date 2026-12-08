import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSetSchema, type PermissionSet } from "./permission-set.js";

export type DescribePermissionSetResponse = {
  permissionSet?: PermissionSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePermissionSetResponseSchema: Schema<DescribePermissionSetResponse> =
  s.object<DescribePermissionSetResponse>(
    {
      permissionSet: s.optional(s.lazy(() => permissionSetSchema)),
      _keysMap: {
        permissionSet: "PermissionSet",
      },
    },
    { additionalProperties: s.json() },
  );
