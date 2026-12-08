import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { emailSchema, type Email } from "./email.js";
import { externalIdSchema, type ExternalId } from "./external-id.js";
import { nameSchema, type Name } from "./name.js";
import { phoneNumberSchema, type PhoneNumber } from "./phone-number.js";
import { photoSchema, type Photo } from "./photo.js";
import { roleSchema, type Role } from "./role.js";
import { userStatusSchema, type UserStatus } from "./user-status.js";

export type DescribeUserResponse = {
  /** The globally unique identifier for the identity store. */
  identityStoreId: string;
  /** The identifier for a user in the identity store. */
  userId: string;
  /**
   * The Amazon Resource Name (ARN) of the user in the identity store. For example,
   * arn:aws:identitystore:::user/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111.
   */
  userArn: string;
  /**
   * The current revision of the user in the identity store. This value changes each time the user
   * is modified.
   */
  revision: string;
  /**
   * A unique string used to identify the user. The length limit is 128 characters. This value can
   * consist of letters, accented characters, symbols, numbers, and punctuation. This value is
   * specified at the time the user is created and stored as an attribute of the user object in the
   * identity store.
   */
  userName?: string;
  /**
   * A list of ExternalId objects that contains the identifiers issued to this resource by an
   * external identity provider.
   */
  externalIds?: ExternalId[];
  name?: Name;
  /** The display name of the user. */
  displayName?: string;
  /** An alternative descriptive name for the user. */
  nickName?: string;
  /** A URL link for the user's profile. */
  profileUrl?: string;
  /** The email address of the user. */
  emails?: Email[];
  /** The physical address of the user. */
  addresses?: Address[];
  /** A list of PhoneNumber objects associated with a user. */
  phoneNumbers?: PhoneNumber[];
  /** A string indicating the type of user. */
  userType?: string;
  /** A string containing the title of the user. */
  title?: string;
  /** The preferred language of the user. */
  preferredLanguage?: string;
  /** A string containing the geographical region or location of the user. */
  locale?: string;
  /** The time zone for a user. */
  timezone?: string;
  /** The current status of the user account. */
  userStatus?: UserStatus;
  /**
   * A list of photos associated with the user. Returns up to 3 photos with their associated
   * metadata including type, display name, and primary designation.
   */
  photos?: Photo[];
  /**
   * The user's personal website or blog URL. Returns the stored website information for the user.
   */
  website?: string;
  /**
   * The user's birthdate in YYYY-MM-DD format. This field returns the stored birthdate information
   * for the user.
   */
  birthdate?: string;
  /** The roles of the user. */
  roles?: Role[];
  /** The date and time the user was created. */
  createdAt?: Date;
  /** The identifier of the user or system that created the user. */
  createdBy?: string;
  /** The date and time the user was last updated. */
  updatedAt?: Date;
  /** The identifier of the user or system that last updated the user. */
  updatedBy?: string;
  /**
   * A map of explicitly requested attribute extensions associated with the user. Not populated if
   * the user has no requested extensions.
   */
  extensions?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserResponseSchema: Schema<DescribeUserResponse> = s.object<DescribeUserResponse>(
  {
    identityStoreId: s.string(),
    userId: s.string(),
    userArn: s.string(),
    revision: s.string(),
    userName: s.optional(s.string()),
    externalIds: s.optional(s.array(s.lazy(() => externalIdSchema))),
    name: s.optional(s.lazy(() => nameSchema)),
    displayName: s.optional(s.string()),
    nickName: s.optional(s.string()),
    profileUrl: s.optional(s.string()),
    emails: s.optional(s.array(s.lazy(() => emailSchema))),
    addresses: s.optional(s.array(s.lazy(() => addressSchema))),
    phoneNumbers: s.optional(s.array(s.lazy(() => phoneNumberSchema))),
    userType: s.optional(s.string()),
    title: s.optional(s.string()),
    preferredLanguage: s.optional(s.string()),
    locale: s.optional(s.string()),
    timezone: s.optional(s.string()),
    userStatus: s.optional(s.lazy(() => userStatusSchema)),
    photos: s.optional(s.array(s.lazy(() => photoSchema))),
    website: s.optional(s.string()),
    birthdate: s.optional(s.string()),
    roles: s.optional(s.array(s.lazy(() => roleSchema))),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    extensions: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      userId: "UserId",
      userArn: "UserArn",
      revision: "Revision",
      userName: "UserName",
      externalIds: "ExternalIds",
      name: "Name",
      displayName: "DisplayName",
      nickName: "NickName",
      profileUrl: "ProfileUrl",
      emails: "Emails",
      addresses: "Addresses",
      phoneNumbers: "PhoneNumbers",
      userType: "UserType",
      title: "Title",
      preferredLanguage: "PreferredLanguage",
      locale: "Locale",
      timezone: "Timezone",
      userStatus: "UserStatus",
      photos: "Photos",
      website: "Website",
      birthdate: "Birthdate",
      roles: "Roles",
      createdAt: "CreatedAt",
      createdBy: "CreatedBy",
      updatedAt: "UpdatedAt",
      updatedBy: "UpdatedBy",
      extensions: "Extensions",
    },
  },
  { additionalProperties: s.json() },
);
