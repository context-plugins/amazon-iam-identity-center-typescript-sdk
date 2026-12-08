import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalIdSchema, type ExternalId } from "./external-id.js";

export type DescribeGroupResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a group in the identity store. */
  groupId: string;
  /**
   * The Amazon Resource Name (ARN) of the group in the identity store. For example,
   * arn:aws:identitystore:::group/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222.
   */
  groupArn: string;
  /**
   * The current revision of the group in the identity store. This value changes each time the group
   * is modified.
   */
  revision: string;
  /**
   * The group’s display name value. The length limit is 1,024 characters. This value can consist of
   * letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return,
   * space, and nonbreaking space in this attribute. This value is specified at the time that the
   * group is created and stored as an attribute of the group object in the identity store.
   */
  displayName?: string;
  /**
   * A list of ExternalId objects that contains the identifiers issued to this resource by an
   * external identity provider.
   */
  externalIds?: ExternalId[];
  /** A string containing a description of the group. */
  description?: string;
  /** The date and time the group was created. */
  createdAt?: Date;
  /** The date and time the group was last updated. */
  updatedAt?: Date;
  /** The identifier of the user or system that created the group. */
  createdBy?: string;
  /** The identifier of the user or system that last updated the group. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGroupResponseSchema: Schema<DescribeGroupResponse> = s.object<DescribeGroupResponse>(
  {
    identityStoreId: s.string(),
    groupId: s.string(),
    groupArn: s.string(),
    revision: s.string(),
    displayName: s.optional(s.string()),
    externalIds: s.optional(s.array(s.lazy(() => externalIdSchema))),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      groupId: "GroupId",
      groupArn: "GroupArn",
      revision: "Revision",
      displayName: "DisplayName",
      externalIds: "ExternalIds",
      description: "Description",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      createdBy: "CreatedBy",
      updatedBy: "UpdatedBy",
    },
  },
  { additionalProperties: s.json() },
);
