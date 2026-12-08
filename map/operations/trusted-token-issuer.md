<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrustedTokenIssuer — operations

Accessor: `client.trustedTokenIssuer` · Source: `src/resources/trusted-token-issuer.ts` · 5 operations · Request and error types: namespace `TrustedTokenIssuer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrustedTokenIssuer

- **Signature**: `createTrustedTokenIssuer(request: TrustedTokenIssuer.CreateTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise<undefined, TrustedTokenIssuer.CreateTrustedTokenIssuerError>`
- **Wire**: `POST /#CreateTrustedTokenIssuer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `TrustedTokenIssuer.CreateTrustedTokenIssuerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustedTokenIssuer.CreateTrustedTokenIssuerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi` | `xAmzTargetAwsSingleSignOnTrustedTokenIssuerApiSchema` | `src/models/xamz-target-aws-single-sign-on-trusted-token-issuer-api.ts` |

### deleteTrustedTokenIssuer

- **Signature**: `deleteTrustedTokenIssuer(request: TrustedTokenIssuer.DeleteTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise<undefined, TrustedTokenIssuer.DeleteTrustedTokenIssuerError>`
- **Wire**: `POST /#DeleteTrustedTokenIssuer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `TrustedTokenIssuer.DeleteTrustedTokenIssuerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustedTokenIssuer.DeleteTrustedTokenIssuerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTrustedTokenIssuer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTrustedTokenIssuer` | `xAmzTargetDeleteTrustedTokenIssuerSchema` | `src/models/xamz-target-delete-trusted-token-issuer.ts` |

### describeTrustedTokenIssuer

- **Signature**: `describeTrustedTokenIssuer(request: TrustedTokenIssuer.DescribeTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise<undefined, TrustedTokenIssuer.DescribeTrustedTokenIssuerError>`
- **Wire**: `POST /#DescribeTrustedTokenIssuer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `TrustedTokenIssuer.DescribeTrustedTokenIssuerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustedTokenIssuer.DescribeTrustedTokenIssuerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTrustedTokenIssuer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTrustedTokenIssuer` | `xAmzTargetDescribeTrustedTokenIssuerSchema` | `src/models/xamz-target-describe-trusted-token-issuer.ts` |

### listTrustedTokenIssuers

- **Signature**: `listTrustedTokenIssuers(request: TrustedTokenIssuer.ListTrustedTokenIssuersRequestParams, options?: RequestOptions): ApiPromise<undefined, TrustedTokenIssuer.ListTrustedTokenIssuersError>`
- **Wire**: `POST /#ListTrustedTokenIssuers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `TrustedTokenIssuer.ListTrustedTokenIssuersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustedTokenIssuer.ListTrustedTokenIssuersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTrustedTokenIssuers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTrustedTokenIssuers` | `xAmzTargetListTrustedTokenIssuersSchema` | `src/models/xamz-target-list-trusted-token-issuers.ts` |

### updateTrustedTokenIssuer

- **Signature**: `updateTrustedTokenIssuer(request: TrustedTokenIssuer.UpdateTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise<undefined, TrustedTokenIssuer.UpdateTrustedTokenIssuerError>`
- **Wire**: `POST /#UpdateTrustedTokenIssuer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `TrustedTokenIssuer.UpdateTrustedTokenIssuerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustedTokenIssuer.UpdateTrustedTokenIssuerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTrustedTokenIssuer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTrustedTokenIssuer` | `xAmzTargetUpdateTrustedTokenIssuerSchema` | `src/models/xamz-target-update-trusted-token-issuer.ts` |

