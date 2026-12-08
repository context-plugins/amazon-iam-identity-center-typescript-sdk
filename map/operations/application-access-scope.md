<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationAccessScope — operations

Accessor: `client.applicationAccessScope` · Source: `src/resources/application-access-scope.ts` · 4 operations · Request and error types: namespace `ApplicationAccessScope`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApplicationAccessScope

- **Signature**: `deleteApplicationAccessScope(request: ApplicationAccessScope.DeleteApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAccessScope.DeleteApplicationAccessScopeError>`
- **Wire**: `POST /#DeleteApplicationAccessScope`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAccessScope.DeleteApplicationAccessScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAccessScope.DeleteApplicationAccessScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplicationAccessScope` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplicationAccessScope` | `xAmzTargetDeleteApplicationAccessScopeSchema` | `src/models/xamz-target-delete-application-access-scope.ts` |

### getApplicationAccessScope

- **Signature**: `getApplicationAccessScope(request: ApplicationAccessScope.GetApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAccessScope.GetApplicationAccessScopeError>`
- **Wire**: `POST /#GetApplicationAccessScope`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAccessScope.GetApplicationAccessScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAccessScope.GetApplicationAccessScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApplicationAccessScope` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApplicationAccessScope` | `xAmzTargetGetApplicationAccessScopeSchema` | `src/models/xamz-target-get-application-access-scope.ts` |

### listApplicationAccessScopes

- **Signature**: `listApplicationAccessScopes(request: ApplicationAccessScope.ListApplicationAccessScopesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAccessScope.ListApplicationAccessScopesError>`
- **Wire**: `POST /#ListApplicationAccessScopes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAccessScope.ListApplicationAccessScopesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAccessScope.ListApplicationAccessScopesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationAccessScopes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationAccessScopes` | `xAmzTargetListApplicationAccessScopesSchema` | `src/models/xamz-target-list-application-access-scopes.ts` |

### putApplicationAccessScope

- **Signature**: `putApplicationAccessScope(request: ApplicationAccessScope.PutApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAccessScope.PutApplicationAccessScopeError>`
- **Wire**: `POST /#PutApplicationAccessScope`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAccessScope.PutApplicationAccessScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAccessScope.PutApplicationAccessScopeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

