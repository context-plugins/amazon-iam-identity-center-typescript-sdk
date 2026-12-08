<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationGrant — operations

Accessor: `client.applicationGrant` · Source: `src/resources/application-grant.ts` · 4 operations · Request and error types: namespace `ApplicationGrant`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApplicationGrant

- **Signature**: `deleteApplicationGrant(request: ApplicationGrant.DeleteApplicationGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationGrant.DeleteApplicationGrantError>`
- **Wire**: `POST /#DeleteApplicationGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationGrant.DeleteApplicationGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationGrant.DeleteApplicationGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplicationGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplicationGrant` | `xAmzTargetDeleteApplicationGrantSchema` | `src/models/xamz-target-delete-application-grant.ts` |

### getApplicationGrant

- **Signature**: `getApplicationGrant(request: ApplicationGrant.GetApplicationGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationGrant.GetApplicationGrantError>`
- **Wire**: `POST /#GetApplicationGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationGrant.GetApplicationGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationGrant.GetApplicationGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApplicationGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApplicationGrant` | `xAmzTargetGetApplicationGrantSchema` | `src/models/xamz-target-get-application-grant.ts` |

### listApplicationGrants

- **Signature**: `listApplicationGrants(request: ApplicationGrant.ListApplicationGrantsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationGrant.ListApplicationGrantsError>`
- **Wire**: `POST /#ListApplicationGrants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationGrant.ListApplicationGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationGrant.ListApplicationGrantsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationGrants` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationGrants` | `xAmzTargetListApplicationGrantsSchema` | `src/models/xamz-target-list-application-grants.ts` |

### putApplicationGrant

- **Signature**: `putApplicationGrant(request: ApplicationGrant.PutApplicationGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationGrant.PutApplicationGrantError>`
- **Wire**: `POST /#PutApplicationGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationGrant.PutApplicationGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationGrant.PutApplicationGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnApplicationGrantApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnApplicationGrantApi` | `xAmzTargetAwsSingleSignOnApplicationGrantApiSchema` | `src/models/xamz-target-aws-single-sign-on-application-grant-api.ts` |

