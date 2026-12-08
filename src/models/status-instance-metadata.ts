import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this Identity Center instance. */
export const StatusInstanceMetadata = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Active: "ACTIVE",
} as const;
export type StatusInstanceMetadata =
  | (typeof StatusInstanceMetadata)[keyof typeof StatusInstanceMetadata]
  | (string & {});

export const statusInstanceMetadataSchema: EnumSchema<StatusInstanceMetadata> =
  s.enumOf<StatusInstanceMetadata>(StatusInstanceMetadata);
