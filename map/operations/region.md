<!-- Generated file — do not edit; regenerated with the SDK. -->

# Region — operations

Accessor: `client.region` · Source: `src/resources/region.ts` · 4 operations · Request and error types: namespace `Region`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addRegion

- **Signature**: `addRegion(request: Region.AddRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, Region.AddRegionError>`
- **Wire**: `POST /#AddRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Region.AddRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Region.AddRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnRegionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnRegionApi` | `xAmzTargetAwsSingleSignOnRegionApiSchema` | `src/models/xamz-target-aws-single-sign-on-region-api.ts` |

### describeRegion

- **Signature**: `describeRegion(request: Region.DescribeRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, Region.DescribeRegionError>`
- **Wire**: `POST /#DescribeRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Region.DescribeRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Region.DescribeRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRegion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRegion` | `xAmzTargetDescribeRegionSchema` | `src/models/xamz-target-describe-region.ts` |

### listRegions

- **Signature**: `listRegions(request: Region.ListRegionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Region.ListRegionsError>`
- **Wire**: `POST /#ListRegions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Region.ListRegionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Region.ListRegionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRegions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRegions` | `xAmzTargetListRegionsSchema` | `src/models/xamz-target-list-regions.ts` |

### removeRegion

- **Signature**: `removeRegion(request: Region.RemoveRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, Region.RemoveRegionError>`
- **Wire**: `POST /#RemoveRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Region.RemoveRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Region.RemoveRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveRegion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveRegion` | `xAmzTargetRemoveRegionSchema` | `src/models/xamz-target-remove-region.ts` |

