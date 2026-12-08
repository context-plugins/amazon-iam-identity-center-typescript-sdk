<!-- Generated file — do not edit; regenerated with the SDK. -->

# IdentityStoreApi — operations

Accessor: `client.identityStoreApi` · Source: `src/resources/identity-store-api.ts` · 3 operations · Request and error types: namespace `IdentityStoreApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeIdentityStore

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeIdentityStore(request: IdentityStoreApi.DescribeIdentityStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, IdentityStoreApi.DescribeIdentityStoreError>`
- **Wire**: `POST /#DescribeIdentityStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `IdentityStoreApi.DescribeIdentityStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityStoreApi.DescribeIdentityStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnIdentityStoreApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnIdentityStoreApi` | `xAmzTargetAwsSingleSignOnIdentityStoreApiSchema` | `src/models/xamz-target-aws-single-sign-on-identity-store-api.ts` |

### listIdentityStores

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIdentityStores(request: IdentityStoreApi.ListIdentityStoresRequestParams, options?: RequestOptions): ApiPromise<undefined, IdentityStoreApi.ListIdentityStoresError>`
- **Wire**: `POST /#ListIdentityStores`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `IdentityStoreApi.ListIdentityStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityStoreApi.ListIdentityStoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIdentityStores` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIdentityStores` | `xAmzTargetListIdentityStoresSchema` | `src/models/xamz-target-list-identity-stores.ts` |

### updateIdentityStore

- **Server**: `defaultAwsSingleSignOnAwsSsoIdentityStoreApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateIdentityStore(request: IdentityStoreApi.UpdateIdentityStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, IdentityStoreApi.UpdateIdentityStoreError>`
- **Wire**: `POST /#UpdateIdentityStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `IdentityStoreApi.UpdateIdentityStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityStoreApi.UpdateIdentityStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateIdentityStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateIdentityStore` | `xAmzTargetUpdateIdentityStoreSchema` | `src/models/xamz-target-update-identity-store.ts` |

