import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enum object indicating the type of resource in the identity store service. Valid values
 * include USER, GROUP, and IDENTITY_STORE.
 */
export const ResourceType = {
  Group: "GROUP",
  User: "USER",
  IdentityStore: "IDENTITY_STORE",
  GroupMembership: "GROUP_MEMBERSHIP",
  ResourcePolicy: "RESOURCE_POLICY",
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType] | (string & {});

export const resourceTypeSchema: EnumSchema<ResourceType> = s.enumOf<ResourceType>(ResourceType);
