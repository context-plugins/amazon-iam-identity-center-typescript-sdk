import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddRegionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance to replicate to the target
   * Region.
   */
  instanceArn: string;
  /**
   * The name of the Amazon Web Services Region to add to the IAM Identity Center instance. The
   * Region name must be 1-32 characters long and follow the pattern of Amazon Web Services Region
   * names (for example, us-east-1).
   */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addRegionRequestSchema: Schema<AddRegionRequest> = s.object<AddRegionRequest>(
  {
    instanceArn: s.string(),
    regionName: s.string(),
    _keysMap: {
      instanceArn: "InstanceArn",
      regionName: "RegionName",
    },
  },
  { additionalProperties: s.json() },
);
