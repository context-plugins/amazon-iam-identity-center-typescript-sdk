<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsSingleSignOnAdmin — operations

Accessor: `client.awsSingleSignOnAdmin` · Source: `src/resources/aws-single-sign-on-admin.ts` · 37 operations · Request and error types: namespace `AwsSingleSignOnAdmin`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam-identity-center`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachCustomerManagedPolicyReferenceToPermissionSet

- **Signature**: `attachCustomerManagedPolicyReferenceToPermissionSet(request: AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError>`
- **Wire**: `POST /#AttachCustomerManagedPolicyReferenceToPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi` | `xAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApiSchema` | `src/models/xamz-target-aws-single-sign-on-aws-single-sign-on-admin-api.ts` |

### attachManagedPolicyToPermissionSet

- **Signature**: `attachManagedPolicyToPermissionSet(request: AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError>`
- **Wire**: `POST /#AttachManagedPolicyToPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAttachManagedPolicyToPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAttachManagedPolicyToPermissionSet` | `xAmzTargetAttachManagedPolicyToPermissionSetSchema` | `src/models/xamz-target-attach-managed-policy-to-permission-set.ts` |

### createAccountAssignment

- **Signature**: `createAccountAssignment(request: AwsSingleSignOnAdmin.CreateAccountAssignmentRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.CreateAccountAssignmentError>`
- **Wire**: `POST /#CreateAccountAssignment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.CreateAccountAssignmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.CreateAccountAssignmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateAccountAssignment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateAccountAssignment` | `xAmzTargetCreateAccountAssignmentSchema` | `src/models/xamz-target-create-account-assignment.ts` |

### createInstanceAccessControlAttributeConfiguration

- **Signature**: `createInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError>`
- **Wire**: `POST /#CreateInstanceAccessControlAttributeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInstanceAccessControlAttributeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInstanceAccessControlAttributeConfiguration` | `xAmzTargetCreateInstanceAccessControlAttributeConfigurationSchema` | `src/models/xamz-target-create-instance-access-control-attribute-configuration.ts` |

### createPermissionSet

- **Signature**: `createPermissionSet(request: AwsSingleSignOnAdmin.CreatePermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.CreatePermissionSetError>`
- **Wire**: `POST /#CreatePermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.CreatePermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.CreatePermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePermissionSet` | `xAmzTargetCreatePermissionSetSchema` | `src/models/xamz-target-create-permission-set.ts` |

### deleteAccountAssignment

- **Signature**: `deleteAccountAssignment(request: AwsSingleSignOnAdmin.DeleteAccountAssignmentRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteAccountAssignmentError>`
- **Wire**: `POST /#DeleteAccountAssignment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DeleteAccountAssignmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DeleteAccountAssignmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAccountAssignment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAccountAssignment` | `xAmzTargetDeleteAccountAssignmentSchema` | `src/models/xamz-target-delete-account-assignment.ts` |

### deleteInlinePolicyFromPermissionSet

- **Signature**: `deleteInlinePolicyFromPermissionSet(request: AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError>`
- **Wire**: `POST /#DeleteInlinePolicyFromPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInlinePolicyFromPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInlinePolicyFromPermissionSet` | `xAmzTargetDeleteInlinePolicyFromPermissionSetSchema` | `src/models/xamz-target-delete-inline-policy-from-permission-set.ts` |

### deleteInstanceAccessControlAttributeConfiguration

- **Signature**: `deleteInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError>`
- **Wire**: `POST /#DeleteInstanceAccessControlAttributeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstanceAccessControlAttributeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstanceAccessControlAttributeConfiguration` | `xAmzTargetDeleteInstanceAccessControlAttributeConfigurationSchema` | `src/models/xamz-target-delete-instance-access-control-attribute-configuration.ts` |

### deletePermissionSet

- **Signature**: `deletePermissionSet(request: AwsSingleSignOnAdmin.DeletePermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DeletePermissionSetError>`
- **Wire**: `POST /#DeletePermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DeletePermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DeletePermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePermissionSet` | `xAmzTargetDeletePermissionSetSchema` | `src/models/xamz-target-delete-permission-set.ts` |

### deletePermissionsBoundaryFromPermissionSet

- **Signature**: `deletePermissionsBoundaryFromPermissionSet(request: AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError>`
- **Wire**: `POST /#DeletePermissionsBoundaryFromPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePermissionsBoundaryFromPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePermissionsBoundaryFromPermissionSet` | `xAmzTargetDeletePermissionsBoundaryFromPermissionSetSchema` | `src/models/xamz-target-delete-permissions-boundary-from-permission-set.ts` |

### describeAccountAssignmentCreationStatus

- **Signature**: `describeAccountAssignmentCreationStatus(request: AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError>`
- **Wire**: `POST /#DescribeAccountAssignmentCreationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAccountAssignmentCreationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAccountAssignmentCreationStatus` | `xAmzTargetDescribeAccountAssignmentCreationStatusSchema` | `src/models/xamz-target-describe-account-assignment-creation-status.ts` |

### describeAccountAssignmentDeletionStatus

- **Signature**: `describeAccountAssignmentDeletionStatus(request: AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError>`
- **Wire**: `POST /#DescribeAccountAssignmentDeletionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAccountAssignmentDeletionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAccountAssignmentDeletionStatus` | `xAmzTargetDescribeAccountAssignmentDeletionStatusSchema` | `src/models/xamz-target-describe-account-assignment-deletion-status.ts` |

### describeInstanceAccessControlAttributeConfiguration

- **Signature**: `describeInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError>`
- **Wire**: `POST /#DescribeInstanceAccessControlAttributeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInstanceAccessControlAttributeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInstanceAccessControlAttributeConfiguration` | `xAmzTargetDescribeInstanceAccessControlAttributeConfigurationSchema` | `src/models/xamz-target-describe-instance-access-control-attribute-configuration.ts` |

### describePermissionSet

- **Signature**: `describePermissionSet(request: AwsSingleSignOnAdmin.DescribePermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribePermissionSetError>`
- **Wire**: `POST /#DescribePermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DescribePermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DescribePermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePermissionSet` | `xAmzTargetDescribePermissionSetSchema` | `src/models/xamz-target-describe-permission-set.ts` |

### describePermissionSetProvisioningStatus

- **Signature**: `describePermissionSetProvisioningStatus(request: AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError>`
- **Wire**: `POST /#DescribePermissionSetProvisioningStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePermissionSetProvisioningStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePermissionSetProvisioningStatus` | `xAmzTargetDescribePermissionSetProvisioningStatusSchema` | `src/models/xamz-target-describe-permission-set-provisioning-status.ts` |

### detachCustomerManagedPolicyReferenceFromPermissionSet

- **Signature**: `detachCustomerManagedPolicyReferenceFromPermissionSet(request: AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError>`
- **Wire**: `POST /#DetachCustomerManagedPolicyReferenceFromPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet` | `xAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSetSchema` | `src/models/xamz-target-detach-customer-managed-policy-reference-from-permission-set.ts` |

### detachManagedPolicyFromPermissionSet

- **Signature**: `detachManagedPolicyFromPermissionSet(request: AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError>`
- **Wire**: `POST /#DetachManagedPolicyFromPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachManagedPolicyFromPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachManagedPolicyFromPermissionSet` | `xAmzTargetDetachManagedPolicyFromPermissionSetSchema` | `src/models/xamz-target-detach-managed-policy-from-permission-set.ts` |

### getInlinePolicyForPermissionSet

- **Signature**: `getInlinePolicyForPermissionSet(request: AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError>`
- **Wire**: `POST /#GetInlinePolicyForPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInlinePolicyForPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInlinePolicyForPermissionSet` | `xAmzTargetGetInlinePolicyForPermissionSetSchema` | `src/models/xamz-target-get-inline-policy-for-permission-set.ts` |

### getPermissionsBoundaryForPermissionSet

- **Signature**: `getPermissionsBoundaryForPermissionSet(request: AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError>`
- **Wire**: `POST /#GetPermissionsBoundaryForPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPermissionsBoundaryForPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPermissionsBoundaryForPermissionSet` | `xAmzTargetGetPermissionsBoundaryForPermissionSetSchema` | `src/models/xamz-target-get-permissions-boundary-for-permission-set.ts` |

### listAccountAssignmentCreationStatus

- **Signature**: `listAccountAssignmentCreationStatus(request: AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError>`
- **Wire**: `POST /#ListAccountAssignmentCreationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountAssignmentCreationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountAssignmentCreationStatus` | `xAmzTargetListAccountAssignmentCreationStatusSchema` | `src/models/xamz-target-list-account-assignment-creation-status.ts` |

### listAccountAssignmentDeletionStatus

- **Signature**: `listAccountAssignmentDeletionStatus(request: AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError>`
- **Wire**: `POST /#ListAccountAssignmentDeletionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountAssignmentDeletionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountAssignmentDeletionStatus` | `xAmzTargetListAccountAssignmentDeletionStatusSchema` | `src/models/xamz-target-list-account-assignment-deletion-status.ts` |

### listAccountAssignments

- **Signature**: `listAccountAssignments(request: AwsSingleSignOnAdmin.ListAccountAssignmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountAssignmentsError>`
- **Wire**: `POST /#ListAccountAssignments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListAccountAssignmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListAccountAssignmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountAssignments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountAssignments` | `xAmzTargetListAccountAssignmentsSchema` | `src/models/xamz-target-list-account-assignments.ts` |

### listAccountsForProvisionedPermissionSet

- **Signature**: `listAccountsForProvisionedPermissionSet(request: AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError>`
- **Wire**: `POST /#ListAccountsForProvisionedPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountsForProvisionedPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountsForProvisionedPermissionSet` | `xAmzTargetListAccountsForProvisionedPermissionSetSchema` | `src/models/xamz-target-list-accounts-for-provisioned-permission-set.ts` |

### listCustomerManagedPolicyReferencesInPermissionSet

- **Signature**: `listCustomerManagedPolicyReferencesInPermissionSet(request: AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError>`
- **Wire**: `POST /#ListCustomerManagedPolicyReferencesInPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet` | `xAmzTargetListCustomerManagedPolicyReferencesInPermissionSetSchema` | `src/models/xamz-target-list-customer-managed-policy-references-in-permission-set.ts` |

### listInstances

- **Signature**: `listInstances(request: AwsSingleSignOnAdmin.ListInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListInstancesError>`
- **Wire**: `POST /#ListInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstances` | `xAmzTargetListInstancesSchema` | `src/models/xamz-target-list-instances.ts` |

### listManagedPoliciesInPermissionSet

- **Signature**: `listManagedPoliciesInPermissionSet(request: AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError>`
- **Wire**: `POST /#ListManagedPoliciesInPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListManagedPoliciesInPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListManagedPoliciesInPermissionSet` | `xAmzTargetListManagedPoliciesInPermissionSetSchema` | `src/models/xamz-target-list-managed-policies-in-permission-set.ts` |

### listPermissionSetProvisioningStatus

- **Signature**: `listPermissionSetProvisioningStatus(request: AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError>`
- **Wire**: `POST /#ListPermissionSetProvisioningStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPermissionSetProvisioningStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPermissionSetProvisioningStatus` | `xAmzTargetListPermissionSetProvisioningStatusSchema` | `src/models/xamz-target-list-permission-set-provisioning-status.ts` |

### listPermissionSets

- **Signature**: `listPermissionSets(request: AwsSingleSignOnAdmin.ListPermissionSetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetsError>`
- **Wire**: `POST /#ListPermissionSets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListPermissionSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListPermissionSetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPermissionSets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPermissionSets` | `xAmzTargetListPermissionSetsSchema` | `src/models/xamz-target-list-permission-sets.ts` |

### listPermissionSetsProvisionedToAccount

- **Signature**: `listPermissionSetsProvisionedToAccount(request: AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError>`
- **Wire**: `POST /#ListPermissionSetsProvisionedToAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPermissionSetsProvisionedToAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPermissionSetsProvisionedToAccount` | `xAmzTargetListPermissionSetsProvisionedToAccountSchema` | `src/models/xamz-target-list-permission-sets-provisioned-to-account.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsSingleSignOnAdmin.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### provisionPermissionSet

- **Signature**: `provisionPermissionSet(request: AwsSingleSignOnAdmin.ProvisionPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.ProvisionPermissionSetError>`
- **Wire**: `POST /#ProvisionPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.ProvisionPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.ProvisionPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetProvisionPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetProvisionPermissionSet` | `xAmzTargetProvisionPermissionSetSchema` | `src/models/xamz-target-provision-permission-set.ts` |

### putInlinePolicyToPermissionSet

- **Signature**: `putInlinePolicyToPermissionSet(request: AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError>`
- **Wire**: `POST /#PutInlinePolicyToPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutInlinePolicyToPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutInlinePolicyToPermissionSet` | `xAmzTargetPutInlinePolicyToPermissionSetSchema` | `src/models/xamz-target-put-inline-policy-to-permission-set.ts` |

### putPermissionsBoundaryToPermissionSet

- **Signature**: `putPermissionsBoundaryToPermissionSet(request: AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError>`
- **Wire**: `POST /#PutPermissionsBoundaryToPermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutPermissionsBoundaryToPermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutPermissionsBoundaryToPermissionSet` | `xAmzTargetPutPermissionsBoundaryToPermissionSetSchema` | `src/models/xamz-target-put-permissions-boundary-to-permission-set.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsSingleSignOnAdmin.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsSingleSignOnAdmin.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateInstanceAccessControlAttributeConfiguration

- **Signature**: `updateInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError>`
- **Wire**: `POST /#UpdateInstanceAccessControlAttributeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInstanceAccessControlAttributeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInstanceAccessControlAttributeConfiguration` | `xAmzTargetUpdateInstanceAccessControlAttributeConfigurationSchema` | `src/models/xamz-target-update-instance-access-control-attribute-configuration.ts` |

### updatePermissionSet

- **Signature**: `updatePermissionSet(request: AwsSingleSignOnAdmin.UpdatePermissionSetRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsSingleSignOnAdmin.UpdatePermissionSetError>`
- **Wire**: `POST /#UpdatePermissionSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamIdentityCenterError` with `kind: "api"`, an instance of `AwsSingleSignOnAdmin.UpdatePermissionSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsSingleSignOnAdmin.UpdatePermissionSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePermissionSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePermissionSet` | `xAmzTargetUpdatePermissionSetSchema` | `src/models/xamz-target-update-permission-set.ts` |

