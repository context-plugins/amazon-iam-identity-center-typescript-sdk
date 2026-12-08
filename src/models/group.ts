import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalIdSchema, type ExternalId } from "./external-id.js";

export type Group = {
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
   * is modified. You can provide it as the Revision parameter of an UpdateGroup or DeleteGroup
   * request to make the operation conditional on the group not having changed. Treat this value as
   * an opaque token: don't parse it or rely on its format or ordering.
   */
  revision: string;
  /**
   * The display name value for the group. The length limit is 1,024 characters. This value can
   * consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage
   * return, space, and nonbreaking space in this attribute. This value is specified at the time the
   * group is created and stored as an attribute of the group object in the identity store. Prefix
   * search supports a maximum of 1,000 characters for the string.
   */
  displayName?: string;
  /**
   * A list of ExternalId objects that contains the identifiers issued to this resource by an
   * external identity provider.
   */
  externalIds?: ExternalId[];
  /** A string containing a description of the specified group. */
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

export const groupSchema: Schema<Group> = s.object<Group>(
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
