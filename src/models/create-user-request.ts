import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { emailSchema, type Email } from "./email.js";
import { nameSchema, type Name } from "./name.js";
import { phoneNumberSchema, type PhoneNumber } from "./phone-number.js";
import { photoSchema, type Photo } from "./photo.js";
import { roleSchema, type Role } from "./role.js";

export type CreateUserRequest = {
  /**
   * The globally unique identifier for the identity store. You can specify the identity store by ID
   * or by Amazon Resource Name (ARN). For example, identity store ID d-1234567890 or identity store
   * ARN arn:aws:identitystore::111122223333:identitystore/d-1234567890.
   */
  identityStoreId: string;
  /**
   * A unique string used to identify the user. The length limit is 128 characters. This value can
   * consist of letters, accented characters, symbols, numbers, and punctuation. This value is
   * specified at the time the user is created and stored as an attribute of the user object in the
   * identity store. Administrator and AWSAdministrators are reserved names and can't be used for
   * users or groups.
   */
  userName?: string;
  name?: Name;
  /**
   * A string containing the name of the user. This value is typically formatted for display when
   * the user is referenced. For example, "John Doe." When used in IAM Identity Center, this
   * parameter is required.
   */
  displayName?: string;
  /** A string containing an alternate name for the user. */
  nickName?: string;
  /** A string containing a URL that might be associated with the user. */
  profileUrl?: string;
  /** A list of Email objects containing email addresses associated with the user. */
  emails?: Email[];
  /** A list of Address objects containing addresses associated with the user. */
  addresses?: Address[];
  /** A list of PhoneNumber objects containing phone numbers associated with the user. */
  phoneNumbers?: PhoneNumber[];
  /**
   * A string indicating the type of user. Possible values are left unspecified. The value can vary
   * based on your specific use case.
   */
  userType?: string;
  /**
   * A string containing the title of the user. Possible values are left unspecified. The value can
   * vary based on your specific use case.
   */
  title?: string;
  /**
   * A string containing the preferred language of the user. For example, "American English" or
   * "en-us."
   */
  preferredLanguage?: string;
  /** A string containing the geographical region or location of the user. */
  locale?: string;
  /** A string containing the time zone of the user. */
  timezone?: string;
  /**
   * A list of photos associated with the user. You can add up to 3 photos per user. Each photo can
   * include a value, type, display name, and primary designation.
   */
  photos?: Photo[];
  /**
   * The user's personal website or blog URL. This field allows users to provide a link to their
   * personal or professional website.
   */
  website?: string;
  /**
   * The user's birthdate in YYYY-MM-DD format. This field supports standard date format for storing
   * personal information.
   */
  birthdate?: string;
  /** A list of Role objects containing roles associated with the user. */
  roles?: Role[];
  /**
   * A map with additional attribute extensions for the user. Each map key corresponds to an
   * extension name, while map values represent extension data in Document type (not supported by
   * Java V1, Go V1 and older versions of the CLI). aws:identitystore:enterprise is the only
   * supported extension name.
   */
  extensions?: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserRequestSchema: Schema<CreateUserRequest> = s.object<CreateUserRequest>(
  {
    identityStoreId: s.string(),
    userName: s.optional(s.string()),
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
    photos: s.optional(s.array(s.lazy(() => photoSchema))),
    website: s.optional(s.string()),
    birthdate: s.optional(s.string()),
    roles: s.optional(s.array(s.lazy(() => roleSchema))),
    extensions: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    _keysMap: {
      identityStoreId: "IdentityStoreId",
      userName: "UserName",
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
      photos: "Photos",
      website: "Website",
      birthdate: "Birthdate",
      roles: "Roles",
      extensions: "Extensions",
    },
  },
  { additionalProperties: s.json() },
);
