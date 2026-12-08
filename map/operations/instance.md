<!-- Generated file — do not edit; regenerated with the SDK. -->

# Instance — operations

Accessor: `client.instance` · Source: `src/resources/instance.ts` · 5 operations · Request and error types: namespace `Instance`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInstance

- **Signature**: `createInstance(request: Instance.CreateInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instance.CreateInstanceError>`
- **Wire**: `POST /#CreateInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Instance.CreateInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instance.CreateInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnInstanceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnInstanceApi` | `xAmzTargetAwsSingleSignOnInstanceApiSchema` | `src/models/xamz-target-aws-single-sign-on-instance-api.ts` |

### deleteInstance

- **Signature**: `deleteInstance(request: Instance.DeleteInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instance.DeleteInstanceError>`
- **Wire**: `POST /#DeleteInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Instance.DeleteInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instance.DeleteInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstance` | `xAmzTargetDeleteInstanceSchema` | `src/models/xamz-target-delete-instance.ts` |

### describeInstance

- **Signature**: `describeInstance(request: Instance.DescribeInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instance.DescribeInstanceError>`
- **Wire**: `POST /#DescribeInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Instance.DescribeInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instance.DescribeInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInstance` | `xAmzTargetDescribeInstanceSchema` | `src/models/xamz-target-describe-instance.ts` |

### listInstances2

- **Signature**: `listInstances2(request: Instance.ListInstances2Request, options?: RequestOptions): ApiPromise<undefined, Instance.ListInstances2Error>`
- **Wire**: `POST /#ListInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Instance.ListInstances2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instance.ListInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstances` | `xAmzTargetListInstancesSchema` | `src/models/xamz-target-list-instances.ts` |

### updateInstance

- **Signature**: `updateInstance(request: Instance.UpdateInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instance.UpdateInstanceError>`
- **Wire**: `POST /#UpdateInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `Instance.UpdateInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instance.UpdateInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInstance` | `xAmzTargetUpdateInstanceSchema` | `src/models/xamz-target-update-instance.ts` |

