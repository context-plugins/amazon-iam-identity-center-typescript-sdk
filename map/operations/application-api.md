<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationApi — operations

Accessor: `client.applicationApi` · Source: `src/resources/application-api.ts` · 5 operations · Request and error types: namespace `ApplicationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplication

- **Signature**: `createApplication(request: ApplicationApi.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationApi.CreateApplicationError>`
- **Wire**: `POST /#CreateApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationApi.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationApi.CreateApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnApplicationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnApplicationApi` | `xAmzTargetAwsSingleSignOnApplicationApiSchema` | `src/models/xamz-target-aws-single-sign-on-application-api.ts` |

### deleteApplication

- **Signature**: `deleteApplication(request: ApplicationApi.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationApi.DeleteApplicationError>`
- **Wire**: `POST /#DeleteApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationApi.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationApi.DeleteApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplication` | `xAmzTargetDeleteApplicationSchema` | `src/models/xamz-target-delete-application.ts` |

### describeApplication

- **Signature**: `describeApplication(request: ApplicationApi.DescribeApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationApi.DescribeApplicationError>`
- **Wire**: `POST /#DescribeApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationApi.DescribeApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationApi.DescribeApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApplication` | `xAmzTargetDescribeApplicationSchema` | `src/models/xamz-target-describe-application.ts` |

### listApplications

- **Signature**: `listApplications(request: ApplicationApi.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationApi.ListApplicationsError>`
- **Wire**: `POST /#ListApplications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationApi.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationApi.ListApplicationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplications` | `xAmzTargetListApplicationsSchema` | `src/models/xamz-target-list-applications.ts` |

### updateApplication

- **Signature**: `updateApplication(request: ApplicationApi.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationApi.UpdateApplicationError>`
- **Wire**: `POST /#UpdateApplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationApi.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationApi.UpdateApplicationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApplication` | `xAmzTargetUpdateApplicationSchema` | `src/models/xamz-target-update-application.ts` |

