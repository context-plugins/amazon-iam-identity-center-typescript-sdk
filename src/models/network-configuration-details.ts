import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkConfigurationDetails = {
  /**
   * Specifies whether the identity store can be accessed only through a virtual private cloud (VPC)
   * endpoint. When set to true, requests must originate from a VPC endpoint.
   */
  vpceAccessRequired: boolean;
  /**
   * A list of virtual private cloud (VPC) ARNs that are allowed to access the identity store API
   * operations. A request is denied unless it originates from a VPC in this list, or from an IP
   * address in ApiAllowSourceIps if one is configured. If this field is empty, access isn't
   * restricted to specific VPCs, but the VPC endpoint requirement from VpceAccessRequired still
   * applies.
   */
  apiRestrictSourceVpcs?: string[];
  /**
   * A list of IP address CIDR ranges that are allowed to access the identity store API operations.
   * A request from an IP address in this list bypasses the identity store's other API network
   * controls: it's permitted even if it doesn't come through a VPC endpoint required by
   * VpceAccessRequired, and even if it doesn't originate from a VPC in ApiRestrictSourceVpcs. If
   * this field is empty, no such IP address exception applies.
   */
  apiAllowSourceIps?: string[];
  /**
   * A list of IP address CIDR ranges that are allowed to access the identity store through the
   * System for Cross-domain Identity Management (SCIM) protocol. Requests from IP addresses outside
   * these ranges are denied. If this field is empty, SCIM requests remain subject to the identity
   * store's other network controls, such as the VPC endpoint requirement.
   */
  scimAllowSourceIps?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConfigurationDetailsSchema: Schema<NetworkConfigurationDetails> =
  s.object<NetworkConfigurationDetails>(
    {
      vpceAccessRequired: s.boolean(),
      apiRestrictSourceVpcs: s.optional(s.array(s.string())),
      apiAllowSourceIps: s.optional(s.array(s.string())),
      scimAllowSourceIps: s.optional(s.array(s.string())),
      _keysMap: {
        vpceAccessRequired: "VpceAccessRequired",
        apiRestrictSourceVpcs: "ApiRestrictSourceVpcs",
        apiAllowSourceIps: "ApiAllowSourceIps",
        scimAllowSourceIps: "ScimAllowSourceIps",
      },
    },
    { additionalProperties: s.json() },
  );
