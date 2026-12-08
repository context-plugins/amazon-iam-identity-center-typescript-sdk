<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationAuthenticationMethod — operations

Accessor: `client.applicationAuthenticationMethod` · Source: `src/resources/application-authentication-method.ts` · 4 operations · Request and error types: namespace `ApplicationAuthenticationMethod`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApplicationAuthenticationMethod

- **Signature**: `deleteApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError>`
- **Wire**: `POST /#DeleteApplicationAuthenticationMethod`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApplicationAuthenticationMethod` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApplicationAuthenticationMethod` | `xAmzTargetDeleteApplicationAuthenticationMethodSchema` | `src/models/xamz-target-delete-application-authentication-method.ts` |

### getApplicationAuthenticationMethod

- **Signature**: `getApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError>`
- **Wire**: `POST /#GetApplicationAuthenticationMethod`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApplicationAuthenticationMethod` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApplicationAuthenticationMethod` | `xAmzTargetGetApplicationAuthenticationMethodSchema` | `src/models/xamz-target-get-application-authentication-method.ts` |

### listApplicationAuthenticationMethods

- **Signature**: `listApplicationAuthenticationMethods(request: ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError>`
- **Wire**: `POST /#ListApplicationAuthenticationMethods`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApplicationAuthenticationMethods` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApplicationAuthenticationMethods` | `xAmzTargetListApplicationAuthenticationMethodsSchema` | `src/models/xamz-target-list-application-authentication-methods.ts` |

### putApplicationAuthenticationMethod

- **Signature**: `putApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise<undefined, ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError>`
- **Wire**: `POST /#PutApplicationAuthenticationMethod`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi` | `xAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApiSchema` | `src/models/xamz-target-aws-single-sign-on-application-authentication-method-api.ts` |

