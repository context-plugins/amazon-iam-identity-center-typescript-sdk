<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationAssignmentApi — operations

Accessor: `client.applicationAssignmentApi` · Source: `src/resources/application-assignment-api.ts` · 5 operations · Request and error types: namespace `ApplicationAssignmentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplicationAssignment

- **Signature**: `createApplicationAssignment(request: ApplicationAssignmentApi.CreateApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAssignmentApi.CreateApplicationAssignmentError>`
- **Wire**: `POST /#CreateApplicationAssignment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAssignmentApi.CreateApplicationAssignmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAssignmentApi.CreateApplicationAssignmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnApplicationAssignmentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnApplicationAssignmentApi` | `xAmzTargetAwsSingleSignOnApplicationAssignmentApiSchema` | `src/models/xamz-target-aws-single-sign-on-application-assignment-api.ts` |

### deleteApplicationAssignment

- **Signature**: `deleteApplicationAssignment(request: ApplicationAssignmentApi.DeleteApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAssignmentApi.DeleteApplicationAssignmentError>`
- **Wire**: `POST /#DeleteApplicationAssignment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAssignmentApi.DeleteApplicationAssignmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAssignmentApi.DeleteApplicationAssignmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplicationAssignment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplicationAssignment` | `xAmzTargetDeleteApplicationAssignmentSchema` | `src/models/xamz-target-delete-application-assignment.ts` |

### describeApplicationAssignment

- **Signature**: `describeApplicationAssignment(request: ApplicationAssignmentApi.DescribeApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAssignmentApi.DescribeApplicationAssignmentError>`
- **Wire**: `POST /#DescribeApplicationAssignment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAssignmentApi.DescribeApplicationAssignmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAssignmentApi.DescribeApplicationAssignmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApplicationAssignment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApplicationAssignment` | `xAmzTargetDescribeApplicationAssignmentSchema` | `src/models/xamz-target-describe-application-assignment.ts` |

### listApplicationAssignments

- **Signature**: `listApplicationAssignments(request: ApplicationAssignmentApi.ListApplicationAssignmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAssignmentApi.ListApplicationAssignmentsError>`
- **Wire**: `POST /#ListApplicationAssignments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAssignmentApi.ListApplicationAssignmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAssignmentApi.ListApplicationAssignmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationAssignments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationAssignments` | `xAmzTargetListApplicationAssignmentsSchema` | `src/models/xamz-target-list-application-assignments.ts` |

### listApplicationAssignmentsForPrincipal

- **Signature**: `listApplicationAssignmentsForPrincipal(request: ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError>`
- **Wire**: `POST /#ListApplicationAssignmentsForPrincipal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationAssignmentsForPrincipal` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationAssignmentsForPrincipal` | `xAmzTargetListApplicationAssignmentsForPrincipalSchema` | `src/models/xamz-target-list-application-assignments-for-principal.ts` |

