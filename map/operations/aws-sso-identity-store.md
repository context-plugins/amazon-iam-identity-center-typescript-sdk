<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsSsoIdentityStore — operations

Accessor: `client.awsSsoIdentityStore` · Source: `src/resources/aws-sso-identity-store.ts` · 19 operations · Request and error types: namespace `AwsSsoIdentityStore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGroup

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGroup(request: AwsSsoIdentityStore.CreateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.CreateGroupError>`
- **Wire**: `POST /#CreateGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.CreateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGroup` | `xAmzTargetCreateGroupSchema` | `src/models/xamz-target-create-group.ts` |

### createGroupMembership

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGroupMembership(request: AwsSsoIdentityStore.CreateGroupMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.CreateGroupMembershipError>`
- **Wire**: `POST /#CreateGroupMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.CreateGroupMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.CreateGroupMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGroupMembership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGroupMembership` | `xAmzTargetCreateGroupMembershipSchema` | `src/models/xamz-target-create-group-membership.ts` |

### createUser

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUser(request: AwsSsoIdentityStore.CreateUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.CreateUserError>`
- **Wire**: `POST /#CreateUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.CreateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.CreateUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUser` | `xAmzTargetCreateUserSchema` | `src/models/xamz-target-create-user.ts` |

### deleteGroup

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroup(request: AwsSsoIdentityStore.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DeleteGroupError>`
- **Wire**: `POST /#DeleteGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DeleteGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGroup` | `xAmzTargetDeleteGroupSchema` | `src/models/xamz-target-delete-group.ts` |

### deleteGroupMembership

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroupMembership(request: AwsSsoIdentityStore.DeleteGroupMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DeleteGroupMembershipError>`
- **Wire**: `POST /#DeleteGroupMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DeleteGroupMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DeleteGroupMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGroupMembership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGroupMembership` | `xAmzTargetDeleteGroupMembershipSchema` | `src/models/xamz-target-delete-group-membership.ts` |

### deleteUser

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUser(request: AwsSsoIdentityStore.DeleteUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DeleteUserError>`
- **Wire**: `POST /#DeleteUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DeleteUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteUser` | `xAmzTargetDeleteUserSchema` | `src/models/xamz-target-delete-user.ts` |

### describeGroup

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeGroup(request: AwsSsoIdentityStore.DescribeGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DescribeGroupError>`
- **Wire**: `POST /#DescribeGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DescribeGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DescribeGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGroup` | `xAmzTargetDescribeGroupSchema` | `src/models/xamz-target-describe-group.ts` |

### describeGroupMembership

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeGroupMembership(request: AwsSsoIdentityStore.DescribeGroupMembershipRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DescribeGroupMembershipError>`
- **Wire**: `POST /#DescribeGroupMembership`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DescribeGroupMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DescribeGroupMembershipRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGroupMembership` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGroupMembership` | `xAmzTargetDescribeGroupMembershipSchema` | `src/models/xamz-target-describe-group-membership.ts` |

### describeUser

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUser(request: AwsSsoIdentityStore.DescribeUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.DescribeUserError>`
- **Wire**: `POST /#DescribeUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.DescribeUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.DescribeUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUser` | `xAmzTargetDescribeUserSchema` | `src/models/xamz-target-describe-user.ts` |

### getGroupId

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGroupId(request: AwsSsoIdentityStore.GetGroupIdRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.GetGroupIdError>`
- **Wire**: `POST /#GetGroupId`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.GetGroupIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.GetGroupIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetGroupId` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetGroupId` | `xAmzTargetGetGroupIdSchema` | `src/models/xamz-target-get-group-id.ts` |

### getGroupMembershipId

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGroupMembershipId(request: AwsSsoIdentityStore.GetGroupMembershipIdRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.GetGroupMembershipIdError>`
- **Wire**: `POST /#GetGroupMembershipId`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.GetGroupMembershipIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.GetGroupMembershipIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetGroupMembershipId` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetGroupMembershipId` | `xAmzTargetGetGroupMembershipIdSchema` | `src/models/xamz-target-get-group-membership-id.ts` |

### getUserId

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUserId(request: AwsSsoIdentityStore.GetUserIdRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.GetUserIdError>`
- **Wire**: `POST /#GetUserId`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.GetUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.GetUserIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUserId` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUserId` | `xAmzTargetGetUserIdSchema` | `src/models/xamz-target-get-user-id.ts` |

### isMemberInGroups

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `isMemberInGroups(request: AwsSsoIdentityStore.IsMemberInGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.IsMemberInGroupsError>`
- **Wire**: `POST /#IsMemberInGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.IsMemberInGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.IsMemberInGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi` | `xAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApiSchema` | `src/models/xamz-target-aws-single-sign-on-aws-sso-identity-store-api.ts` |

### listGroupMemberships

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupMemberships(request: AwsSsoIdentityStore.ListGroupMembershipsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupMembershipsError>`
- **Wire**: `POST /#ListGroupMemberships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.ListGroupMembershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.ListGroupMembershipsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGroupMemberships` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGroupMemberships` | `xAmzTargetListGroupMembershipsSchema` | `src/models/xamz-target-list-group-memberships.ts` |

### listGroupMembershipsForMember

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupMembershipsForMember(request: AwsSsoIdentityStore.ListGroupMembershipsForMemberRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupMembershipsForMemberError>`
- **Wire**: `POST /#ListGroupMembershipsForMember`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.ListGroupMembershipsForMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.ListGroupMembershipsForMemberRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGroupMembershipsForMember` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGroupMembershipsForMember` | `xAmzTargetListGroupMembershipsForMemberSchema` | `src/models/xamz-target-list-group-memberships-for-member.ts` |

### listGroups

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroups(request: AwsSsoIdentityStore.ListGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.ListGroupsError>`
- **Wire**: `POST /#ListGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.ListGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.ListGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGroups` | `xAmzTargetListGroupsSchema` | `src/models/xamz-target-list-groups.ts` |

### listUsers

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUsers(request: AwsSsoIdentityStore.ListUsersRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.ListUsersError>`
- **Wire**: `POST /#ListUsers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.ListUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.ListUsersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUsers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUsers` | `xAmzTargetListUsersSchema` | `src/models/xamz-target-list-users.ts` |

### updateGroup

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGroup(request: AwsSsoIdentityStore.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.UpdateGroupError>`
- **Wire**: `POST /#UpdateGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.UpdateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.UpdateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGroup` | `xAmzTargetUpdateGroupSchema` | `src/models/xamz-target-update-group.ts` |

### updateUser

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUser(request: AwsSsoIdentityStore.UpdateUserRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSsoIdentityStore.UpdateUserError>`
- **Wire**: `POST /#UpdateUser`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSsoIdentityStore.UpdateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSsoIdentityStore.UpdateUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateUser` | `xAmzTargetUpdateUserSchema` | `src/models/xamz-target-update-user.ts` |

