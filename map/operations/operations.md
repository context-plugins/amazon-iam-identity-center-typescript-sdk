<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 17 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createToken

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createToken(request?: Operations.CreateTokenRequest, options?: RequestOptions): ApiPromise<CreateTokenResponse, Operations.CreateTokenError>`
- **Wire**: `POST /token`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTokenResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.CreateTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oidcAccessDeniedException"` [400] `OidcAccessDeniedException` · `"oidcInternalServerException"` [500] `OidcInternalServerException` · `"invalidClientException"` [401] `InvalidClientException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TokenRequest` | `tokenRequestSchema` | `src/models/token-request.ts` |
| `CreateTokenResponse` | `createTokenResponseSchema` | `src/models/create-token-response.ts` |
| `OidcAccessDeniedException` | `oidcAccessDeniedExceptionSchema` | `src/models/oidc-access-denied-exception.ts` |
| `OidcInternalServerException` | `oidcInternalServerExceptionSchema` | `src/models/oidc-internal-server-exception.ts` |
| `InvalidClientException` | `invalidClientExceptionSchema` | `src/models/invalid-client-exception.ts` |

### createTokenWithIam

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createTokenWithIam(request?: Operations.CreateTokenWithIamRequest, options?: RequestOptions): ApiPromise<CreateTokenWithIamResponse, Operations.CreateTokenWithIamError>`
- **Wire**: `POST /token?aws_iam=t`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTokenWithIamResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.CreateTokenWithIamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oidcAccessDeniedException"` [400] `OidcAccessDeniedException` · `"oidcInternalServerException"` [500] `OidcInternalServerException` · `"invalidClientException"` [401] `InvalidClientException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTokenWithIamRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TokenAwsIamTRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TokenAwsIamTRequest` | `tokenAwsIamTRequestSchema` | `src/models/token-aws-iam-trequest.ts` |
| `CreateTokenWithIamResponse` | `createTokenWithIamResponseSchema` | `src/models/create-token-with-iam-response.ts` |
| `OidcAccessDeniedException` | `oidcAccessDeniedExceptionSchema` | `src/models/oidc-access-denied-exception.ts` |
| `OidcInternalServerException` | `oidcInternalServerExceptionSchema` | `src/models/oidc-internal-server-exception.ts` |
| `InvalidClientException` | `invalidClientExceptionSchema` | `src/models/invalid-client-exception.ts` |

### describeApplicationProvider

- **Signature**: `describeApplicationProvider(request: Operations.DescribeApplicationProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeApplicationProviderError>`
- **Wire**: `POST /#DescribeApplicationProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.DescribeApplicationProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeApplicationProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApplicationProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApplicationProvider` | `xAmzTargetDescribeApplicationProviderSchema` | `src/models/xamz-target-describe-application-provider.ts` |

### getApplicationAssignmentConfiguration

- **Signature**: `getApplicationAssignmentConfiguration(request: Operations.GetApplicationAssignmentConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetApplicationAssignmentConfigurationError>`
- **Wire**: `POST /#GetApplicationAssignmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.GetApplicationAssignmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetApplicationAssignmentConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApplicationAssignmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApplicationAssignmentConfiguration` | `xAmzTargetGetApplicationAssignmentConfigurationSchema` | `src/models/xamz-target-get-application-assignment-configuration.ts` |

### getApplicationSessionConfiguration

- **Signature**: `getApplicationSessionConfiguration(request: Operations.GetApplicationSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetApplicationSessionConfigurationError>`
- **Wire**: `POST /#GetApplicationSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.GetApplicationSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetApplicationSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApplicationSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApplicationSessionConfiguration` | `xAmzTargetGetApplicationSessionConfigurationSchema` | `src/models/xamz-target-get-application-session-configuration.ts` |

### getRoleCredentials

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRoleCredentials(request: Operations.GetRoleCredentialsRequest, options?: RequestOptions): ApiPromise<GetRoleCredentialsResponse, Operations.GetRoleCredentialsError>`
- **Wire**: `GET /federation/credentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRoleCredentialsResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.GetRoleCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRoleCredentialsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleName` | `query` | `role_name` | `string` | yes |
| `accountId` | `query` | `account_id` | `string` | yes |
| `xAmzSsoBearerToken` | `header` | `x-amz-sso_bearer_token` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoleCredentialsResponse` | `getRoleCredentialsResponseSchema` | `src/models/get-role-credentials-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### isMemberInGroups2

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `isMemberInGroups2(request: Operations.IsMemberInGroups2Request, options?: RequestOptions): ApiPromise<undefined, Operations.IsMemberInGroups2Error>`
- **Wire**: `POST /#IsMemberInGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.IsMemberInGroups2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.IsMemberInGroups2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetIsMemberInGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetIsMemberInGroups` | `xAmzTargetIsMemberInGroupsSchema` | `src/models/xamz-target-is-member-in-groups.ts` |

### listAccountAssignmentsForPrincipal

- **Signature**: `listAccountAssignmentsForPrincipal(request: Operations.ListAccountAssignmentsForPrincipalRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAccountAssignmentsForPrincipalError>`
- **Wire**: `POST /#ListAccountAssignmentsForPrincipal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.ListAccountAssignmentsForPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountAssignmentsForPrincipalRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountAssignmentsForPrincipal` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountAssignmentsForPrincipal` | `xAmzTargetListAccountAssignmentsForPrincipalSchema` | `src/models/xamz-target-list-account-assignments-for-principal.ts` |

### listAccountRoles

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAccountRoles(request: Operations.ListAccountRolesRequest, options?: RequestOptions): ApiPromise<ListAccountRolesResponse, Operations.ListAccountRolesError>`
- **Wire**: `GET /assignment/roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccountRolesResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.ListAccountRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountRolesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `query` | `account_id` | `string` | yes |
| `nextToken` | `query` | `next_token` | `string` | no |
| `maxResult` | `query` | `max_result` | `number` | no |
| `xAmzSsoBearerToken` | `header` | `x-amz-sso_bearer_token` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAccountRolesResponse` | `listAccountRolesResponseSchema` | `src/models/list-account-roles-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listAccounts

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAccounts(request: Operations.ListAccountsRequest, options?: RequestOptions): ApiPromise<ListAccountsResponse, Operations.ListAccountsError>`
- **Wire**: `GET /assignment/accounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccountsResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.ListAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `next_token` | `string` | no |
| `maxResult` | `query` | `max_result` | `number` | no |
| `xAmzSsoBearerToken` | `header` | `x-amz-sso_bearer_token` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAccountsResponse` | `listAccountsResponseSchema` | `src/models/list-accounts-response.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listApplicationProviders

- **Signature**: `listApplicationProviders(request: Operations.ListApplicationProvidersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListApplicationProvidersError>`
- **Wire**: `POST /#ListApplicationProviders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.ListApplicationProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListApplicationProvidersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationProviders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationProviders` | `xAmzTargetListApplicationProvidersSchema` | `src/models/xamz-target-list-application-providers.ts` |

### logout

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `logout(request: Operations.LogoutRequest, options?: RequestOptions): ApiPromise<string, Operations.LogoutError>`
- **Wire**: `POST /logout`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.LogoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestException"` [400] `InvalidRequestException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.LogoutRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzSsoBearerToken` | `header` | `x-amz-sso_bearer_token` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### provisionPermissionSet2

- **Signature**: `provisionPermissionSet2(request: Operations.ProvisionPermissionSet2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ProvisionPermissionSet2Error>`
- **Wire**: `POST /#ProvisionPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.ProvisionPermissionSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ProvisionPermissionSet2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetProvisionPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetProvisionPermissionSet` | `xAmzTargetProvisionPermissionSetSchema` | `src/models/xamz-target-provision-permission-set.ts` |

### putApplicationAssignmentConfiguration

- **Signature**: `putApplicationAssignmentConfiguration(request: Operations.PutApplicationAssignmentConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutApplicationAssignmentConfigurationError>`
- **Wire**: `POST /#PutApplicationAssignmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.PutApplicationAssignmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutApplicationAssignmentConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutApplicationAssignmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutApplicationAssignmentConfiguration` | `xAmzTargetPutApplicationAssignmentConfigurationSchema` | `src/models/xamz-target-put-application-assignment-configuration.ts` |

### putApplicationSessionConfiguration

- **Signature**: `putApplicationSessionConfiguration(request: Operations.PutApplicationSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutApplicationSessionConfigurationError>`
- **Wire**: `POST /#PutApplicationSessionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.PutApplicationSessionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutApplicationSessionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutApplicationSessionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutApplicationSessionConfiguration` | `xAmzTargetPutApplicationSessionConfigurationSchema` | `src/models/xamz-target-put-application-session-configuration.ts` |

### registerClient

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerClient(request?: Operations.RegisterClientRequest, options?: RequestOptions): ApiPromise<RegisterClientResponse, Operations.RegisterClientError>`
- **Wire**: `POST /client/register`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterClientResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.RegisterClientError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oidcInternalServerException"` [500] `OidcInternalServerException` · `"invalidClientMetadataException"` [400] `InvalidClientMetadataException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterClientRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClientRegisterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClientRegisterRequest` | `clientRegisterRequestSchema` | `src/models/client-register-request.ts` |
| `RegisterClientResponse` | `registerClientResponseSchema` | `src/models/register-client-response.ts` |
| `OidcInternalServerException` | `oidcInternalServerExceptionSchema` | `src/models/oidc-internal-server-exception.ts` |
| `InvalidClientMetadataException` | `invalidClientMetadataExceptionSchema` | `src/models/invalid-client-metadata-exception.ts` |

### startDeviceAuthorization

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startDeviceAuthorization(request?: Operations.StartDeviceAuthorizationRequest, options?: RequestOptions): ApiPromise<StartDeviceAuthorizationResponse, Operations.StartDeviceAuthorizationError>`
- **Wire**: `POST /device_authorization`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDeviceAuthorizationResponse`
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Operations.StartDeviceAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oidcInternalServerException"` [500] `OidcInternalServerException` · `"invalidClientException"` [401] `InvalidClientException` · `"oidcInvalidRequestException"` [400] `OidcInvalidRequestException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartDeviceAuthorizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeviceAuthorizationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeviceAuthorizationRequest` | `deviceAuthorizationRequestSchema` | `src/models/device-authorization-request.ts` |
| `StartDeviceAuthorizationResponse` | `startDeviceAuthorizationResponseSchema` | `src/models/start-device-authorization-response.ts` |
| `OidcInternalServerException` | `oidcInternalServerExceptionSchema` | `src/models/oidc-internal-server-exception.ts` |
| `InvalidClientException` | `invalidClientExceptionSchema` | `src/models/invalid-client-exception.ts` |
| `OidcInvalidRequestException` | `oidcInvalidRequestExceptionSchema` | `src/models/oidc-invalid-request-exception.ts` |

