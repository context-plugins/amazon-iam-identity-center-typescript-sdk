# Reference

> Source: [AmazonIamIdentityCenterClient](src/client.ts)

## ApplicationAccessScope

> Source: [ApplicationAccessScope](src/resources/application-access-scope.ts)

<details>
<summary><code>deleteApplicationAccessScope(request: ApplicationAccessScope.DeleteApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAccessScope.DeleteApplicationAccessScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an IAM Identity Center access scope from an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAccessScope.deleteApplicationAccessScope({
    xAmzTarget: XAmzTargetDeleteApplicationAccessScope.SwbExternalServiceDeleteApplicationAccessScope,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAccessScope.DeleteApplicationAccessScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAccessScope
  .deleteApplicationAccessScope({
    xAmzTarget: XAmzTargetDeleteApplicationAccessScope.SwbExternalServiceDeleteApplicationAccessScope,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplicationAccessScope](src/models/xamz-target-delete-application-access-scope.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAccessScope.deleteApplicationAccessScope(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAccessScope.DeleteApplicationAccessScopeError](src/resources/application-access-scope.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAccessScope.deleteApplicationAccessScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAccessScope.DeleteApplicationAccessScopeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationAccessScope(request: ApplicationAccessScope.GetApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAccessScope.GetApplicationAccessScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the authorized targets for an IAM Identity Center access scope for an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAccessScope.getApplicationAccessScope({
    xAmzTarget: XAmzTargetGetApplicationAccessScope.SwbExternalServiceGetApplicationAccessScope,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAccessScope.GetApplicationAccessScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAccessScope
  .getApplicationAccessScope({
    xAmzTarget: XAmzTargetGetApplicationAccessScope.SwbExternalServiceGetApplicationAccessScope,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApplicationAccessScope](src/models/xamz-target-get-application-access-scope.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAccessScope.getApplicationAccessScope(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAccessScope.GetApplicationAccessScopeError](src/resources/application-access-scope.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAccessScope.getApplicationAccessScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAccessScope.GetApplicationAccessScopeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationAccessScopes(request: ApplicationAccessScope.ListApplicationAccessScopesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAccessScope.ListApplicationAccessScopesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the access scopes and authorized targets associated with an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAccessScope.listApplicationAccessScopes({
    xAmzTarget: XAmzTargetListApplicationAccessScopes.SwbExternalServiceListApplicationAccessScopes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAccessScope.ListApplicationAccessScopesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAccessScope
  .listApplicationAccessScopes({
    xAmzTarget: XAmzTargetListApplicationAccessScopes.SwbExternalServiceListApplicationAccessScopes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationAccessScopes](src/models/xamz-target-list-application-access-scopes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAccessScope.listApplicationAccessScopes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAccessScope.ListApplicationAccessScopesError](src/resources/application-access-scope.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAccessScope.listApplicationAccessScopes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAccessScope.ListApplicationAccessScopesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApplicationAccessScope(request: ApplicationAccessScope.PutApplicationAccessScopeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAccessScope.PutApplicationAccessScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates the list of authorized targets for an IAM Identity Center access scope for an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAccessScope.putApplicationAccessScope({
    xAmzTarget: XAmzTarget.SwbExternalServicePutApplicationAccessScope,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAccessScope.PutApplicationAccessScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAccessScope
  .putApplicationAccessScope({ xAmzTarget: XAmzTarget.SwbExternalServicePutApplicationAccessScope })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAccessScope.putApplicationAccessScope(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAccessScope.PutApplicationAccessScopeError](src/resources/application-access-scope.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAccessScope.putApplicationAccessScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAccessScope.PutApplicationAccessScopeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ApplicationApi

> Source: [ApplicationApi](src/resources/application-api.ts)

<details>
<summary><code>createApplication(request: ApplicationApi.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationApi.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an OAuth 2.0 customer managed application in IAM Identity Center for the given application provider. This API does not support creating SAML 2.0 customer managed applications or Amazon Web Services managed applications. To learn how to create an Amazon Web Services managed application, see the application user guide. You can create a SAML 2.0 customer managed application in the Amazon Web Services Management Console only. See Setting up customer managed SAML 2.0 applications. For more information on these application types, see Amazon Web Services managed applications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationApi.createApplication({
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationApi.SwbExternalServiceCreateApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationApi.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationApi
  .createApplication({
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationApi.SwbExternalServiceCreateApplication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnApplicationApi](src/models/xamz-target-aws-single-sign-on-application-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationApi.createApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationApi.CreateApplicationError](src/resources/application-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationApi.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationApi.CreateApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: ApplicationApi.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationApi.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the association with the application. The connected service resource still exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationApi.deleteApplication({
    xAmzTarget: XAmzTargetDeleteApplication.SwbExternalServiceDeleteApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationApi.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationApi
  .deleteApplication({ xAmzTarget: XAmzTargetDeleteApplication.SwbExternalServiceDeleteApplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplication](src/models/xamz-target-delete-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationApi.deleteApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationApi.DeleteApplicationError](src/resources/application-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationApi.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationApi.DeleteApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplication(request: ApplicationApi.DescribeApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationApi.DescribeApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of an application associated with an instance of IAM Identity Center.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationApi.describeApplication({
    xAmzTarget: XAmzTargetDescribeApplication.SwbExternalServiceDescribeApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationApi.DescribeApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationApi
  .describeApplication({ xAmzTarget: XAmzTargetDescribeApplication.SwbExternalServiceDescribeApplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApplication](src/models/xamz-target-describe-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationApi.describeApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationApi.DescribeApplicationError](src/resources/application-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationApi.describeApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationApi.DescribeApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request: ApplicationApi.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationApi.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all applications associated with the instance of IAM Identity Center. When listing applications for an organization instance in the management account, member accounts must use the applicationAccount parameter to filter the list to only applications created from that account. When listing applications for an account instance in the same member account, a filter is not required.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationApi.listApplications({
    xAmzTarget: XAmzTargetListApplications.SwbExternalServiceListApplications,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationApi.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationApi
  .listApplications({ xAmzTarget: XAmzTargetListApplications.SwbExternalServiceListApplications })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplications](src/models/xamz-target-list-applications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationApi.listApplications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationApi.ListApplicationsError](src/resources/application-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationApi.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationApi.ListApplicationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: ApplicationApi.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationApi.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates application properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationApi.updateApplication({
    xAmzTarget: XAmzTargetUpdateApplication.SwbExternalServiceUpdateApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationApi.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationApi
  .updateApplication({ xAmzTarget: XAmzTargetUpdateApplication.SwbExternalServiceUpdateApplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApplication](src/models/xamz-target-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationApi.updateApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationApi.UpdateApplicationError](src/resources/application-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationApi.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationApi.UpdateApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ApplicationAssignmentApi

> Source: [ApplicationAssignmentApi](src/resources/application-assignment-api.ts)

<details>
<summary><code>createApplicationAssignment(request: ApplicationAssignmentApi.CreateApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAssignmentApi.CreateApplicationAssignmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grant application access to a user or group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAssignmentApi.createApplicationAssignment({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnApplicationAssignmentApi.SwbExternalServiceCreateApplicationAssignment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAssignmentApi.CreateApplicationAssignmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAssignmentApi
  .createApplicationAssignment({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnApplicationAssignmentApi.SwbExternalServiceCreateApplicationAssignment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnApplicationAssignmentApi](src/models/xamz-target-aws-single-sign-on-application-assignment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAssignmentApi.createApplicationAssignment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAssignmentApi.CreateApplicationAssignmentError](src/resources/application-assignment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAssignmentApi.createApplicationAssignment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAssignmentApi.CreateApplicationAssignmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplicationAssignment(request: ApplicationAssignmentApi.DeleteApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAssignmentApi.DeleteApplicationAssignmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revoke application access to an application by deleting application assignments for a user or group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAssignmentApi.deleteApplicationAssignment({
    xAmzTarget: XAmzTargetDeleteApplicationAssignment.SwbExternalServiceDeleteApplicationAssignment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAssignmentApi.DeleteApplicationAssignmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAssignmentApi
  .deleteApplicationAssignment({
    xAmzTarget: XAmzTargetDeleteApplicationAssignment.SwbExternalServiceDeleteApplicationAssignment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplicationAssignment](src/models/xamz-target-delete-application-assignment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAssignmentApi.deleteApplicationAssignment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAssignmentApi.DeleteApplicationAssignmentError](src/resources/application-assignment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAssignmentApi.deleteApplicationAssignment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAssignmentApi.DeleteApplicationAssignmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplicationAssignment(request: ApplicationAssignmentApi.DescribeApplicationAssignmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAssignmentApi.DescribeApplicationAssignmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a direct assignment of a user or group to an application. If the user doesn’t have a direct assignment to the application, the user may still have access to the application through a group. Therefore, don’t use this API to test access to an application for a user. Instead use ListApplicationAssignmentsForPrincipal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAssignmentApi.describeApplicationAssignment({
    xAmzTarget: XAmzTargetDescribeApplicationAssignment.SwbExternalServiceDescribeApplicationAssignment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAssignmentApi.DescribeApplicationAssignmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAssignmentApi
  .describeApplicationAssignment({
    xAmzTarget: XAmzTargetDescribeApplicationAssignment.SwbExternalServiceDescribeApplicationAssignment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApplicationAssignment](src/models/xamz-target-describe-application-assignment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAssignmentApi.describeApplicationAssignment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAssignmentApi.DescribeApplicationAssignmentError](src/resources/application-assignment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAssignmentApi.describeApplicationAssignment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAssignmentApi.DescribeApplicationAssignmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationAssignments(request: ApplicationAssignmentApi.ListApplicationAssignmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAssignmentApi.ListApplicationAssignmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon Web Services account users that are assigned to an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAssignmentApi.listApplicationAssignments({
    xAmzTarget: XAmzTargetListApplicationAssignments.SwbExternalServiceListApplicationAssignments,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAssignmentApi.ListApplicationAssignmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAssignmentApi
  .listApplicationAssignments({
    xAmzTarget: XAmzTargetListApplicationAssignments.SwbExternalServiceListApplicationAssignments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationAssignments](src/models/xamz-target-list-application-assignments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAssignmentApi.listApplicationAssignments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAssignmentApi.ListApplicationAssignmentsError](src/resources/application-assignment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAssignmentApi.listApplicationAssignments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAssignmentApi.ListApplicationAssignmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationAssignmentsForPrincipal(request: ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the applications to which a specified principal is assigned. You must provide a filter when calling this action from a member account against your organization instance of IAM Identity Center. A filter is not required when called from the management account against an organization instance of IAM Identity Center, or from a member account against an account instance of IAM Identity Center in the same account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAssignmentApi.listApplicationAssignmentsForPrincipal({
    xAmzTarget:
      XAmzTargetListApplicationAssignmentsForPrincipal.SwbExternalServiceListApplicationAssignmentsForPrincipal,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAssignmentApi
  .listApplicationAssignmentsForPrincipal({
    xAmzTarget:
      XAmzTargetListApplicationAssignmentsForPrincipal.SwbExternalServiceListApplicationAssignmentsForPrincipal,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationAssignmentsForPrincipal](src/models/xamz-target-list-application-assignments-for-principal.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAssignmentApi.listApplicationAssignmentsForPrincipal(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError](src/resources/application-assignment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAssignmentApi.listApplicationAssignmentsForPrincipal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAssignmentApi.ListApplicationAssignmentsForPrincipalError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ApplicationAuthenticationMethod

> Source: [ApplicationAuthenticationMethod](src/resources/application-authentication-method.ts)

<details>
<summary><code>deleteApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an authentication method from an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAuthenticationMethod.deleteApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetDeleteApplicationAuthenticationMethod.SwbExternalServiceDeleteApplicationAuthenticationMethod,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAuthenticationMethod
  .deleteApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetDeleteApplicationAuthenticationMethod.SwbExternalServiceDeleteApplicationAuthenticationMethod,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplicationAuthenticationMethod](src/models/xamz-target-delete-application-authentication-method.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAuthenticationMethod.deleteApplicationAuthenticationMethod(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError](src/resources/application-authentication-method.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAuthenticationMethod.deleteApplicationAuthenticationMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAuthenticationMethod.DeleteApplicationAuthenticationMethodError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an authentication method used by an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAuthenticationMethod.getApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetGetApplicationAuthenticationMethod.SwbExternalServiceGetApplicationAuthenticationMethod,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAuthenticationMethod
  .getApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetGetApplicationAuthenticationMethod.SwbExternalServiceGetApplicationAuthenticationMethod,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApplicationAuthenticationMethod](src/models/xamz-target-get-application-authentication-method.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAuthenticationMethod.getApplicationAuthenticationMethod(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError](src/resources/application-authentication-method.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAuthenticationMethod.getApplicationAuthenticationMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAuthenticationMethod.GetApplicationAuthenticationMethodError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationAuthenticationMethods(request: ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the authentication methods supported by the specified application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAuthenticationMethod.listApplicationAuthenticationMethods({
    xAmzTarget:
      XAmzTargetListApplicationAuthenticationMethods.SwbExternalServiceListApplicationAuthenticationMethods,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAuthenticationMethod
  .listApplicationAuthenticationMethods({
    xAmzTarget:
      XAmzTargetListApplicationAuthenticationMethods.SwbExternalServiceListApplicationAuthenticationMethods,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationAuthenticationMethods](src/models/xamz-target-list-application-authentication-methods.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAuthenticationMethod.listApplicationAuthenticationMethods(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError](src/resources/application-authentication-method.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAuthenticationMethod.listApplicationAuthenticationMethods(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAuthenticationMethod.ListApplicationAuthenticationMethodsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApplicationAuthenticationMethod(request: ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an authentication method for an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationAuthenticationMethod.putApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi.SwbExternalServicePutApplicationAuthenticationMethod,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationAuthenticationMethod
  .putApplicationAuthenticationMethod({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi.SwbExternalServicePutApplicationAuthenticationMethod,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnApplicationAuthenticationMethodApi](src/models/xamz-target-aws-single-sign-on-application-authentication-method-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationAuthenticationMethod.putApplicationAuthenticationMethod(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError](src/resources/application-authentication-method.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationAuthenticationMethod.putApplicationAuthenticationMethod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationAuthenticationMethod.PutApplicationAuthenticationMethodError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ApplicationGrant

> Source: [ApplicationGrant](src/resources/application-grant.ts)

<details>
<summary><code>deleteApplicationGrant(request: ApplicationGrant.DeleteApplicationGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationGrant.DeleteApplicationGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a grant from an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationGrant.deleteApplicationGrant({
    xAmzTarget: XAmzTargetDeleteApplicationGrant.SwbExternalServiceDeleteApplicationGrant,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationGrant.DeleteApplicationGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationGrant
  .deleteApplicationGrant({
    xAmzTarget: XAmzTargetDeleteApplicationGrant.SwbExternalServiceDeleteApplicationGrant,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplicationGrant](src/models/xamz-target-delete-application-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationGrant.deleteApplicationGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationGrant.DeleteApplicationGrantError](src/resources/application-grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationGrant.deleteApplicationGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationGrant.DeleteApplicationGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationGrant(request: ApplicationGrant.GetApplicationGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationGrant.GetApplicationGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an application grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationGrant.getApplicationGrant({
    xAmzTarget: XAmzTargetGetApplicationGrant.SwbExternalServiceGetApplicationGrant,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationGrant.GetApplicationGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationGrant
  .getApplicationGrant({ xAmzTarget: XAmzTargetGetApplicationGrant.SwbExternalServiceGetApplicationGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApplicationGrant](src/models/xamz-target-get-application-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationGrant.getApplicationGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationGrant.GetApplicationGrantError](src/resources/application-grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationGrant.getApplicationGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationGrant.GetApplicationGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationGrants(request: ApplicationGrant.ListApplicationGrantsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationGrant.ListApplicationGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the grants associated with an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationGrant.listApplicationGrants({
    xAmzTarget: XAmzTargetListApplicationGrants.SwbExternalServiceListApplicationGrants,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationGrant.ListApplicationGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationGrant
  .listApplicationGrants({
    xAmzTarget: XAmzTargetListApplicationGrants.SwbExternalServiceListApplicationGrants,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationGrants](src/models/xamz-target-list-application-grants.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationGrant.listApplicationGrants(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationGrant.ListApplicationGrantsError](src/resources/application-grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationGrant.listApplicationGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationGrant.ListApplicationGrantsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApplicationGrant(request: ApplicationGrant.PutApplicationGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApplicationGrant.PutApplicationGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a configuration for an application to use grants. Conceptually grants are authorization to request actions related to tokens. This configuration will be used when parties are requesting and receiving tokens during the trusted identity propagation process. For more information on the IAM Identity Center supported grant workflows, see SAML 2.0 and OAuth 2.0. A grant is created between your applications and Identity Center instance which enables an application to use specified mechanisms to obtain tokens. These tokens are used by your applications to gain access to Amazon Web Services resources on behalf of users. The following elements are within these exchanges: Requester - The application requesting access to Amazon Web Services resources. Subject - Typically the user that is requesting access to Amazon Web Services resources. Grant - Conceptually, a grant is authorization to access Amazon Web Services resources. These grants authorize token generation for authenticating access to the requester and for the request to make requests on behalf of the subjects. There are four types of grants: AuthorizationCode - Allows an application to request authorization through a series of

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.applicationGrant.putApplicationGrant({
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationGrantApi.SwbExternalServicePutApplicationGrant,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApplicationGrant.PutApplicationGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applicationGrant
  .putApplicationGrant({
    xAmzTarget: XAmzTargetAwsSingleSignOnApplicationGrantApi.SwbExternalServicePutApplicationGrant,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnApplicationGrantApi](src/models/xamz-target-aws-single-sign-on-application-grant-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applicationGrant.putApplicationGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApplicationGrant.PutApplicationGrantError](src/resources/application-grant.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applicationGrant.putApplicationGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApplicationGrant.PutApplicationGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AwsSingleSignOnAdmin

> Source: [AwsSingleSignOnAdmin](src/resources/aws-single-sign-on-admin.ts)

<details>
<summary><code>attachCustomerManagedPolicyReferenceToPermissionSet(request: AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified customer managed policy to the specified PermissionSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.attachCustomerManagedPolicyReferenceToPermissionSet({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi.SwbExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .attachCustomerManagedPolicyReferenceToPermissionSet({
    xAmzTarget:
      XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi.SwbExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnAwsSingleSignOnAdminApi](src/models/xamz-target-aws-single-sign-on-aws-single-sign-on-admin-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.attachCustomerManagedPolicyReferenceToPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.attachCustomerManagedPolicyReferenceToPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.AttachCustomerManagedPolicyReferenceToPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachManagedPolicyToPermissionSet(request: AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches an Amazon Web Services managed policy ARN to a permission set. If the permission set is already referenced by one or more account assignments, you will need to call ProvisionPermissionSet after this operation. Calling ProvisionPermissionSet applies the corresponding IAM policy updates to all assigned accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.attachManagedPolicyToPermissionSet({
    xAmzTarget:
      XAmzTargetAttachManagedPolicyToPermissionSet.SwbExternalServiceAttachManagedPolicyToPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .attachManagedPolicyToPermissionSet({
    xAmzTarget:
      XAmzTargetAttachManagedPolicyToPermissionSet.SwbExternalServiceAttachManagedPolicyToPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAttachManagedPolicyToPermissionSet](src/models/xamz-target-attach-managed-policy-to-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.attachManagedPolicyToPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.attachManagedPolicyToPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.AttachManagedPolicyToPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAccountAssignment(request: AwsSingleSignOnAdmin.CreateAccountAssignmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.CreateAccountAssignmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns access to a principal for a specified Amazon Web Services account using a specified permission set. The term principal here refers to a user or group that is defined in IAM Identity Center. As part of a successful CreateAccountAssignment call, the specified permission set will automatically be provisioned to the account in the form of an IAM policy. That policy is attached to the IAM role created in IAM Identity Center. If the permission set is subsequently updated, the corresponding IAM policies attached to roles in your accounts will not be updated automatically. In this case, you must call ProvisionPermissionSet to make these updates. After a successful response, call DescribeAccountAssignmentCreationStatus to describe the status of an assignment creation request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.createAccountAssignment({
    xAmzTarget: XAmzTargetCreateAccountAssignment.SwbExternalServiceCreateAccountAssignment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.CreateAccountAssignmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .createAccountAssignment({
    xAmzTarget: XAmzTargetCreateAccountAssignment.SwbExternalServiceCreateAccountAssignment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateAccountAssignment](src/models/xamz-target-create-account-assignment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.createAccountAssignment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.CreateAccountAssignmentError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.createAccountAssignment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.CreateAccountAssignmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance. You can also specify new attributes to add to your ABAC configuration during the enabling process. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide. After a successful response, call DescribeInstanceAccessControlAttributeConfiguration to validate that InstanceAccessControlAttributeConfiguration was created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.createInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetCreateInstanceAccessControlAttributeConfiguration.SwbExternalServiceCreateInstanceAccessControlAttributeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .createInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetCreateInstanceAccessControlAttributeConfiguration.SwbExternalServiceCreateInstanceAccessControlAttributeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateInstanceAccessControlAttributeConfiguration](src/models/xamz-target-create-instance-access-control-attribute-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.createInstanceAccessControlAttributeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.createInstanceAccessControlAttributeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.CreateInstanceAccessControlAttributeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPermissionSet(request: AwsSingleSignOnAdmin.CreatePermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.CreatePermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a permission set within a specified IAM Identity Center instance. To grant users and groups access to Amazon Web Services account resources, use CreateAccountAssignment .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.createPermissionSet({
    xAmzTarget: XAmzTargetCreatePermissionSet.SwbExternalServiceCreatePermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.CreatePermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .createPermissionSet({ xAmzTarget: XAmzTargetCreatePermissionSet.SwbExternalServiceCreatePermissionSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePermissionSet](src/models/xamz-target-create-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.createPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.CreatePermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.createPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.CreatePermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountAssignment(request: AwsSingleSignOnAdmin.DeleteAccountAssignmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DeleteAccountAssignmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a principal's access from a specified Amazon Web Services account using a specified permission set. After a successful response, call DescribeAccountAssignmentDeletionStatus to describe the status of an assignment deletion request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.deleteAccountAssignment({
    xAmzTarget: XAmzTargetDeleteAccountAssignment.SwbExternalServiceDeleteAccountAssignment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DeleteAccountAssignmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .deleteAccountAssignment({
    xAmzTarget: XAmzTargetDeleteAccountAssignment.SwbExternalServiceDeleteAccountAssignment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAccountAssignment](src/models/xamz-target-delete-account-assignment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.deleteAccountAssignment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DeleteAccountAssignmentError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.deleteAccountAssignment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DeleteAccountAssignmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInlinePolicyFromPermissionSet(request: AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the inline policy from a specified permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.deleteInlinePolicyFromPermissionSet({
    xAmzTarget:
      XAmzTargetDeleteInlinePolicyFromPermissionSet.SwbExternalServiceDeleteInlinePolicyFromPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .deleteInlinePolicyFromPermissionSet({
    xAmzTarget:
      XAmzTargetDeleteInlinePolicyFromPermissionSet.SwbExternalServiceDeleteInlinePolicyFromPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInlinePolicyFromPermissionSet](src/models/xamz-target-delete-inline-policy-from-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.deleteInlinePolicyFromPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.deleteInlinePolicyFromPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DeleteInlinePolicyFromPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the attributes-based access control (ABAC) feature for the specified IAM Identity Center instance and deletes all of the attribute mappings that have been configured. Once deleted, any attributes that are received from an identity source and any custom attributes you have previously configured will not be passed. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.deleteInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetDeleteInstanceAccessControlAttributeConfiguration.SwbExternalServiceDeleteInstanceAccessControlAttributeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .deleteInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetDeleteInstanceAccessControlAttributeConfiguration.SwbExternalServiceDeleteInstanceAccessControlAttributeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstanceAccessControlAttributeConfiguration](src/models/xamz-target-delete-instance-access-control-attribute-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.deleteInstanceAccessControlAttributeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.deleteInstanceAccessControlAttributeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DeleteInstanceAccessControlAttributeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePermissionSet(request: AwsSingleSignOnAdmin.DeletePermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DeletePermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.deletePermissionSet({
    xAmzTarget: XAmzTargetDeletePermissionSet.SwbExternalServiceDeletePermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DeletePermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .deletePermissionSet({ xAmzTarget: XAmzTargetDeletePermissionSet.SwbExternalServiceDeletePermissionSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePermissionSet](src/models/xamz-target-delete-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.deletePermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DeletePermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.deletePermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DeletePermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePermissionsBoundaryFromPermissionSet(request: AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the permissions boundary from a specified PermissionSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.deletePermissionsBoundaryFromPermissionSet({
    xAmzTarget:
      XAmzTargetDeletePermissionsBoundaryFromPermissionSet.SwbExternalServiceDeletePermissionsBoundaryFromPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .deletePermissionsBoundaryFromPermissionSet({
    xAmzTarget:
      XAmzTargetDeletePermissionsBoundaryFromPermissionSet.SwbExternalServiceDeletePermissionsBoundaryFromPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePermissionsBoundaryFromPermissionSet](src/models/xamz-target-delete-permissions-boundary-from-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.deletePermissionsBoundaryFromPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.deletePermissionsBoundaryFromPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DeletePermissionsBoundaryFromPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountAssignmentCreationStatus(request: AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the status of the assignment creation request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.describeAccountAssignmentCreationStatus({
    xAmzTarget:
      XAmzTargetDescribeAccountAssignmentCreationStatus.SwbExternalServiceDescribeAccountAssignmentCreationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .describeAccountAssignmentCreationStatus({
    xAmzTarget:
      XAmzTargetDescribeAccountAssignmentCreationStatus.SwbExternalServiceDescribeAccountAssignmentCreationStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAccountAssignmentCreationStatus](src/models/xamz-target-describe-account-assignment-creation-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.describeAccountAssignmentCreationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.describeAccountAssignmentCreationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentCreationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountAssignmentDeletionStatus(request: AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the status of the assignment deletion request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.describeAccountAssignmentDeletionStatus({
    xAmzTarget:
      XAmzTargetDescribeAccountAssignmentDeletionStatus.SwbExternalServiceDescribeAccountAssignmentDeletionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .describeAccountAssignmentDeletionStatus({
    xAmzTarget:
      XAmzTargetDescribeAccountAssignmentDeletionStatus.SwbExternalServiceDescribeAccountAssignmentDeletionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAccountAssignmentDeletionStatus](src/models/xamz-target-describe-account-assignment-deletion-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.describeAccountAssignmentDeletionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.describeAccountAssignmentDeletionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DescribeAccountAssignmentDeletionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of IAM Identity Center identity store attributes that have been configured to work with attributes-based access control (ABAC) for the specified IAM Identity Center instance. This will not return attributes configured and sent by an external identity provider. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.describeInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetDescribeInstanceAccessControlAttributeConfiguration.SwbExternalServiceDescribeInstanceAccessControlAttributeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .describeInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetDescribeInstanceAccessControlAttributeConfiguration.SwbExternalServiceDescribeInstanceAccessControlAttributeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeInstanceAccessControlAttributeConfiguration](src/models/xamz-target-describe-instance-access-control-attribute-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.describeInstanceAccessControlAttributeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.describeInstanceAccessControlAttributeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DescribeInstanceAccessControlAttributeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePermissionSet(request: AwsSingleSignOnAdmin.DescribePermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DescribePermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of the permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.describePermissionSet({
    xAmzTarget: XAmzTargetDescribePermissionSet.SwbExternalServiceDescribePermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DescribePermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .describePermissionSet({
    xAmzTarget: XAmzTargetDescribePermissionSet.SwbExternalServiceDescribePermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePermissionSet](src/models/xamz-target-describe-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.describePermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DescribePermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.describePermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DescribePermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePermissionSetProvisioningStatus(request: AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the status for the given permission set provisioning request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.describePermissionSetProvisioningStatus({
    xAmzTarget:
      XAmzTargetDescribePermissionSetProvisioningStatus.SwbExternalServiceDescribePermissionSetProvisioningStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .describePermissionSetProvisioningStatus({
    xAmzTarget:
      XAmzTargetDescribePermissionSetProvisioningStatus.SwbExternalServiceDescribePermissionSetProvisioningStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePermissionSetProvisioningStatus](src/models/xamz-target-describe-permission-set-provisioning-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.describePermissionSetProvisioningStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.describePermissionSetProvisioningStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DescribePermissionSetProvisioningStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachCustomerManagedPolicyReferenceFromPermissionSet(request: AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches the specified customer managed policy from the specified PermissionSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.detachCustomerManagedPolicyReferenceFromPermissionSet({
    xAmzTarget:
      XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet.SwbExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .detachCustomerManagedPolicyReferenceFromPermissionSet({
    xAmzTarget:
      XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet.SwbExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachCustomerManagedPolicyReferenceFromPermissionSet](src/models/xamz-target-detach-customer-managed-policy-reference-from-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.detachCustomerManagedPolicyReferenceFromPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.detachCustomerManagedPolicyReferenceFromPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DetachCustomerManagedPolicyReferenceFromPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachManagedPolicyFromPermissionSet(request: AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches the attached Amazon Web Services managed policy ARN from the specified permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.detachManagedPolicyFromPermissionSet({
    xAmzTarget:
      XAmzTargetDetachManagedPolicyFromPermissionSet.SwbExternalServiceDetachManagedPolicyFromPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .detachManagedPolicyFromPermissionSet({
    xAmzTarget:
      XAmzTargetDetachManagedPolicyFromPermissionSet.SwbExternalServiceDetachManagedPolicyFromPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachManagedPolicyFromPermissionSet](src/models/xamz-target-detach-managed-policy-from-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.detachManagedPolicyFromPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.detachManagedPolicyFromPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.DetachManagedPolicyFromPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInlinePolicyForPermissionSet(request: AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains the inline policy assigned to the permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.getInlinePolicyForPermissionSet({
    xAmzTarget: XAmzTargetGetInlinePolicyForPermissionSet.SwbExternalServiceGetInlinePolicyForPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .getInlinePolicyForPermissionSet({
    xAmzTarget: XAmzTargetGetInlinePolicyForPermissionSet.SwbExternalServiceGetInlinePolicyForPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInlinePolicyForPermissionSet](src/models/xamz-target-get-inline-policy-for-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.getInlinePolicyForPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.getInlinePolicyForPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.GetInlinePolicyForPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPermissionsBoundaryForPermissionSet(request: AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains the permissions boundary for a specified PermissionSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.getPermissionsBoundaryForPermissionSet({
    xAmzTarget:
      XAmzTargetGetPermissionsBoundaryForPermissionSet.SwbExternalServiceGetPermissionsBoundaryForPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .getPermissionsBoundaryForPermissionSet({
    xAmzTarget:
      XAmzTargetGetPermissionsBoundaryForPermissionSet.SwbExternalServiceGetPermissionsBoundaryForPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPermissionsBoundaryForPermissionSet](src/models/xamz-target-get-permissions-boundary-for-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.getPermissionsBoundaryForPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.getPermissionsBoundaryForPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.GetPermissionsBoundaryForPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAssignmentCreationStatus(request: AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the status of the Amazon Web Services account assignment creation requests for a specified IAM Identity Center instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listAccountAssignmentCreationStatus({
    xAmzTarget:
      XAmzTargetListAccountAssignmentCreationStatus.SwbExternalServiceListAccountAssignmentCreationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listAccountAssignmentCreationStatus({
    xAmzTarget:
      XAmzTargetListAccountAssignmentCreationStatus.SwbExternalServiceListAccountAssignmentCreationStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountAssignmentCreationStatus](src/models/xamz-target-list-account-assignment-creation-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listAccountAssignmentCreationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listAccountAssignmentCreationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentCreationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAssignmentDeletionStatus(request: AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the status of the Amazon Web Services account assignment deletion requests for a specified IAM Identity Center instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listAccountAssignmentDeletionStatus({
    xAmzTarget:
      XAmzTargetListAccountAssignmentDeletionStatus.SwbExternalServiceListAccountAssignmentDeletionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listAccountAssignmentDeletionStatus({
    xAmzTarget:
      XAmzTargetListAccountAssignmentDeletionStatus.SwbExternalServiceListAccountAssignmentDeletionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountAssignmentDeletionStatus](src/models/xamz-target-list-account-assignment-deletion-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listAccountAssignmentDeletionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listAccountAssignmentDeletionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentDeletionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAssignments(request: AwsSingleSignOnAdmin.ListAccountAssignmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the assignee of the specified Amazon Web Services account with the specified permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listAccountAssignments({
    xAmzTarget: XAmzTargetListAccountAssignments.SwbExternalServiceListAccountAssignments,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListAccountAssignmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listAccountAssignments({
    xAmzTarget: XAmzTargetListAccountAssignments.SwbExternalServiceListAccountAssignments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountAssignments](src/models/xamz-target-list-account-assignments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listAccountAssignments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListAccountAssignmentsError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listAccountAssignments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListAccountAssignmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountsForProvisionedPermissionSet(request: AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the Amazon Web Services accounts where the specified permission set is provisioned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listAccountsForProvisionedPermissionSet({
    xAmzTarget:
      XAmzTargetListAccountsForProvisionedPermissionSet.SwbExternalServiceListAccountsForProvisionedPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listAccountsForProvisionedPermissionSet({
    xAmzTarget:
      XAmzTargetListAccountsForProvisionedPermissionSet.SwbExternalServiceListAccountsForProvisionedPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountsForProvisionedPermissionSet](src/models/xamz-target-list-accounts-for-provisioned-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listAccountsForProvisionedPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listAccountsForProvisionedPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListAccountsForProvisionedPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomerManagedPolicyReferencesInPermissionSet(request: AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all customer managed policies attached to a specified PermissionSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listCustomerManagedPolicyReferencesInPermissionSet({
    xAmzTarget:
      XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet.SwbExternalServiceListCustomerManagedPolicyReferencesInPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listCustomerManagedPolicyReferencesInPermissionSet({
    xAmzTarget:
      XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet.SwbExternalServiceListCustomerManagedPolicyReferencesInPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCustomerManagedPolicyReferencesInPermissionSet](src/models/xamz-target-list-customer-managed-policy-references-in-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listCustomerManagedPolicyReferencesInPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listCustomerManagedPolicyReferencesInPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListCustomerManagedPolicyReferencesInPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstances(request: AwsSingleSignOnAdmin.ListInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the details of the organization and account instances of IAM Identity Center that were created in or visible to the account calling this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listInstances({
    xAmzTarget: XAmzTargetListInstances.SwbExternalServiceListInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listInstances({ xAmzTarget: XAmzTargetListInstances.SwbExternalServiceListInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstances](src/models/xamz-target-list-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListInstancesError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listManagedPoliciesInPermissionSet(request: AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Amazon Web Services managed policy that is attached to a specified permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listManagedPoliciesInPermissionSet({
    xAmzTarget:
      XAmzTargetListManagedPoliciesInPermissionSet.SwbExternalServiceListManagedPoliciesInPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listManagedPoliciesInPermissionSet({
    xAmzTarget:
      XAmzTargetListManagedPoliciesInPermissionSet.SwbExternalServiceListManagedPoliciesInPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListManagedPoliciesInPermissionSet](src/models/xamz-target-list-managed-policies-in-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listManagedPoliciesInPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listManagedPoliciesInPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListManagedPoliciesInPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPermissionSetProvisioningStatus(request: AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listPermissionSetProvisioningStatus({
    xAmzTarget:
      XAmzTargetListPermissionSetProvisioningStatus.SwbExternalServiceListPermissionSetProvisioningStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listPermissionSetProvisioningStatus({
    xAmzTarget:
      XAmzTargetListPermissionSetProvisioningStatus.SwbExternalServiceListPermissionSetProvisioningStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPermissionSetProvisioningStatus](src/models/xamz-target-list-permission-set-provisioning-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listPermissionSetProvisioningStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listPermissionSetProvisioningStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetProvisioningStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPermissionSets(request: AwsSingleSignOnAdmin.ListPermissionSetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the PermissionSets in an IAM Identity Center instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listPermissionSets({
    xAmzTarget: XAmzTargetListPermissionSets.SwbExternalServiceListPermissionSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListPermissionSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listPermissionSets({ xAmzTarget: XAmzTargetListPermissionSets.SwbExternalServiceListPermissionSets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPermissionSets](src/models/xamz-target-list-permission-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listPermissionSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListPermissionSetsError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listPermissionSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPermissionSetsProvisionedToAccount(request: AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the permission sets that are provisioned to a specified Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listPermissionSetsProvisionedToAccount({
    xAmzTarget:
      XAmzTargetListPermissionSetsProvisionedToAccount.SwbExternalServiceListPermissionSetsProvisionedToAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listPermissionSetsProvisionedToAccount({
    xAmzTarget:
      XAmzTargetListPermissionSetsProvisionedToAccount.SwbExternalServiceListPermissionSetsProvisionedToAccount,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPermissionSetsProvisionedToAccount](src/models/xamz-target-list-permission-sets-provisioned-to-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listPermissionSetsProvisionedToAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listPermissionSetsProvisionedToAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListPermissionSetsProvisionedToAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsSingleSignOnAdmin.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.SwbExternalServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.SwbExternalServiceListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ListTagsForResourceError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>provisionPermissionSet(request: AwsSingleSignOnAdmin.ProvisionPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.ProvisionPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The process by which a specified permission set is provisioned to the specified target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.provisionPermissionSet({
    xAmzTarget: XAmzTargetProvisionPermissionSet.SwbExternalServiceProvisionPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.ProvisionPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .provisionPermissionSet({
    xAmzTarget: XAmzTargetProvisionPermissionSet.SwbExternalServiceProvisionPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetProvisionPermissionSet](src/models/xamz-target-provision-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.provisionPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.ProvisionPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.provisionPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.ProvisionPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putInlinePolicyToPermissionSet(request: AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches an inline policy to a permission set. If the permission set is already referenced by one or more account assignments, you will need to call ProvisionPermissionSet after this action to apply the corresponding IAM policy updates to all assigned accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.putInlinePolicyToPermissionSet({
    xAmzTarget: XAmzTargetPutInlinePolicyToPermissionSet.SwbExternalServicePutInlinePolicyToPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .putInlinePolicyToPermissionSet({
    xAmzTarget: XAmzTargetPutInlinePolicyToPermissionSet.SwbExternalServicePutInlinePolicyToPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutInlinePolicyToPermissionSet](src/models/xamz-target-put-inline-policy-to-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.putInlinePolicyToPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.putInlinePolicyToPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.PutInlinePolicyToPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPermissionsBoundaryToPermissionSet(request: AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches an Amazon Web Services managed or customer managed policy to the specified PermissionSet as a permissions boundary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.putPermissionsBoundaryToPermissionSet({
    xAmzTarget:
      XAmzTargetPutPermissionsBoundaryToPermissionSet.SwbExternalServicePutPermissionsBoundaryToPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .putPermissionsBoundaryToPermissionSet({
    xAmzTarget:
      XAmzTargetPutPermissionsBoundaryToPermissionSet.SwbExternalServicePutPermissionsBoundaryToPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPermissionsBoundaryToPermissionSet](src/models/xamz-target-put-permissions-boundary-to-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.putPermissionsBoundaryToPermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.putPermissionsBoundaryToPermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.PutPermissionsBoundaryToPermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsSingleSignOnAdmin.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a set of tags with a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.tagResource({
    xAmzTarget: XAmzTargetTagResource.SwbExternalServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .tagResource({ xAmzTarget: XAmzTargetTagResource.SwbExternalServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.TagResourceError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsSingleSignOnAdmin.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a set of tags from a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.untagResource({
    xAmzTarget: XAmzTargetUntagResource.SwbExternalServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.SwbExternalServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.UntagResourceError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInstanceAccessControlAttributeConfiguration(request: AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the IAM Identity Center identity store attributes that you can use with the IAM Identity Center instance for attributes-based access control (ABAC). When using an external identity provider as an identity source, you can pass attributes through the SAML assertion as an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center replaces the attribute value with the value from the IAM Identity Center identity store. For more information about ABAC, see Attribute-Based Access Control in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.updateInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetUpdateInstanceAccessControlAttributeConfiguration.SwbExternalServiceUpdateInstanceAccessControlAttributeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .updateInstanceAccessControlAttributeConfiguration({
    xAmzTarget:
      XAmzTargetUpdateInstanceAccessControlAttributeConfiguration.SwbExternalServiceUpdateInstanceAccessControlAttributeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInstanceAccessControlAttributeConfiguration](src/models/xamz-target-update-instance-access-control-attribute-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.updateInstanceAccessControlAttributeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.updateInstanceAccessControlAttributeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.UpdateInstanceAccessControlAttributeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePermissionSet(request: AwsSingleSignOnAdmin.UpdatePermissionSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSingleSignOnAdmin.UpdatePermissionSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing permission set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSingleSignOnAdmin.updatePermissionSet({
    xAmzTarget: XAmzTargetUpdatePermissionSet.SwbExternalServiceUpdatePermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSingleSignOnAdmin.UpdatePermissionSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSingleSignOnAdmin
  .updatePermissionSet({ xAmzTarget: XAmzTargetUpdatePermissionSet.SwbExternalServiceUpdatePermissionSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePermissionSet](src/models/xamz-target-update-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSingleSignOnAdmin.updatePermissionSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSingleSignOnAdmin.UpdatePermissionSetError](src/resources/aws-single-sign-on-admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSingleSignOnAdmin.updatePermissionSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSingleSignOnAdmin.UpdatePermissionSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AwsSsoIdentityStore

> Source: [AwsSsoIdentityStore](src/resources/aws-sso-identity-store.ts)

<details>
<summary><code>createGroup(request: AwsSsoIdentityStore.CreateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a group within the specified identity store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.createGroup({
    xAmzTarget: XAmzTargetCreateGroup.AwsIdentityStoreCreateGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .createGroup({ xAmzTarget: XAmzTargetCreateGroup.AwsIdentityStoreCreateGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGroup](src/models/xamz-target-create-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.createGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.CreateGroupError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.CreateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGroupMembership(request: AwsSsoIdentityStore.CreateGroupMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.CreateGroupMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a relationship between a member and a group. The following identifiers must be specified: GroupId, IdentityStoreId, and MemberId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.createGroupMembership({
    xAmzTarget: XAmzTargetCreateGroupMembership.AwsIdentityStoreCreateGroupMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.CreateGroupMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .createGroupMembership({
    xAmzTarget: XAmzTargetCreateGroupMembership.AwsIdentityStoreCreateGroupMembership,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGroupMembership](src/models/xamz-target-create-group-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.createGroupMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.CreateGroupMembershipError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.createGroupMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.CreateGroupMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUser(request: AwsSsoIdentityStore.CreateUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.CreateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a user within the specified identity store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.createUser({
    xAmzTarget: XAmzTargetCreateUser.AwsIdentityStoreCreateUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.CreateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .createUser({ xAmzTarget: XAmzTargetCreateUser.AwsIdentityStoreCreateUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUser](src/models/xamz-target-create-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.createUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.CreateUserError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.createUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.CreateUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: AwsSsoIdentityStore.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a group within an identity store given GroupId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.deleteGroup({
    xAmzTarget: XAmzTargetDeleteGroup.AwsIdentityStoreDeleteGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .deleteGroup({ xAmzTarget: XAmzTargetDeleteGroup.AwsIdentityStoreDeleteGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGroup](src/models/xamz-target-delete-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.deleteGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DeleteGroupError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DeleteGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroupMembership(request: AwsSsoIdentityStore.DeleteGroupMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DeleteGroupMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a membership within a group given MembershipId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.deleteGroupMembership({
    xAmzTarget: XAmzTargetDeleteGroupMembership.AwsIdentityStoreDeleteGroupMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DeleteGroupMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .deleteGroupMembership({
    xAmzTarget: XAmzTargetDeleteGroupMembership.AwsIdentityStoreDeleteGroupMembership,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGroupMembership](src/models/xamz-target-delete-group-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.deleteGroupMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DeleteGroupMembershipError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.deleteGroupMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DeleteGroupMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUser(request: AwsSsoIdentityStore.DeleteUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user within an identity store given UserId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.deleteUser({
    xAmzTarget: XAmzTargetDeleteUser.AwsIdentityStoreDeleteUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .deleteUser({ xAmzTarget: XAmzTargetDeleteUser.AwsIdentityStoreDeleteUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteUser](src/models/xamz-target-delete-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.deleteUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DeleteUserError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DeleteUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGroup(request: AwsSsoIdentityStore.DescribeGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DescribeGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the group metadata and attributes from GroupId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.describeGroup({
    xAmzTarget: XAmzTargetDescribeGroup.AwsIdentityStoreDescribeGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DescribeGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .describeGroup({ xAmzTarget: XAmzTargetDescribeGroup.AwsIdentityStoreDescribeGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGroup](src/models/xamz-target-describe-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.describeGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DescribeGroupError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.describeGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DescribeGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGroupMembership(request: AwsSsoIdentityStore.DescribeGroupMembershipRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DescribeGroupMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves membership metadata and attributes from MembershipId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.describeGroupMembership({
    xAmzTarget: XAmzTargetDescribeGroupMembership.AwsIdentityStoreDescribeGroupMembership,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DescribeGroupMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .describeGroupMembership({
    xAmzTarget: XAmzTargetDescribeGroupMembership.AwsIdentityStoreDescribeGroupMembership,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGroupMembership](src/models/xamz-target-describe-group-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.describeGroupMembership(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DescribeGroupMembershipError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.describeGroupMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DescribeGroupMembershipError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUser(request: AwsSsoIdentityStore.DescribeUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.DescribeUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the user metadata and attributes from the UserId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.describeUser({
    xAmzTarget: XAmzTargetDescribeUser.AwsIdentityStoreDescribeUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.DescribeUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .describeUser({ xAmzTarget: XAmzTargetDescribeUser.AwsIdentityStoreDescribeUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUser](src/models/xamz-target-describe-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.describeUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.DescribeUserError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.describeUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.DescribeUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupId(request: AwsSsoIdentityStore.GetGroupIdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.GetGroupIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves GroupId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.getGroupId({
    xAmzTarget: XAmzTargetGetGroupId.AwsIdentityStoreGetGroupId,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.GetGroupIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .getGroupId({ xAmzTarget: XAmzTargetGetGroupId.AwsIdentityStoreGetGroupId })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetGroupId](src/models/xamz-target-get-group-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.getGroupId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.GetGroupIdError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.getGroupId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.GetGroupIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupMembershipId(request: AwsSsoIdentityStore.GetGroupMembershipIdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.GetGroupMembershipIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the MembershipId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.getGroupMembershipId({
    xAmzTarget: XAmzTargetGetGroupMembershipId.AwsIdentityStoreGetGroupMembershipId,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.GetGroupMembershipIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .getGroupMembershipId({ xAmzTarget: XAmzTargetGetGroupMembershipId.AwsIdentityStoreGetGroupMembershipId })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetGroupMembershipId](src/models/xamz-target-get-group-membership-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.getGroupMembershipId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.GetGroupMembershipIdError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.getGroupMembershipId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.GetGroupMembershipIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserId(request: AwsSsoIdentityStore.GetUserIdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.GetUserIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the UserId in an identity store. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.getUserId({ xAmzTarget: XAmzTargetGetUserId.AwsIdentityStoreGetUserId });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.GetUserIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .getUserId({ xAmzTarget: XAmzTargetGetUserId.AwsIdentityStoreGetUserId })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUserId](src/models/xamz-target-get-user-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.getUserId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.GetUserIdError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.getUserId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.GetUserIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>isMemberInGroups(request: AwsSsoIdentityStore.IsMemberInGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.IsMemberInGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks the user's membership in all requested groups and returns if the member exists in all queried groups. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.isMemberInGroups({
    xAmzTarget: XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi.AwsIdentityStoreIsMemberInGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.IsMemberInGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .isMemberInGroups({
    xAmzTarget: XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi.AwsIdentityStoreIsMemberInGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnAwsSsoIdentityStoreApi](src/models/xamz-target-aws-single-sign-on-aws-sso-identity-store-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.isMemberInGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.IsMemberInGroupsError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.isMemberInGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.IsMemberInGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupMemberships(request: AwsSsoIdentityStore.ListGroupMembershipsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.ListGroupMembershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For the specified group in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.listGroupMemberships({
    xAmzTarget: XAmzTargetListGroupMemberships.AwsIdentityStoreListGroupMemberships,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.ListGroupMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .listGroupMemberships({ xAmzTarget: XAmzTargetListGroupMemberships.AwsIdentityStoreListGroupMemberships })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGroupMemberships](src/models/xamz-target-list-group-memberships.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.listGroupMemberships(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.ListGroupMembershipsError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.listGroupMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.ListGroupMembershipsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupMembershipsForMember(request: AwsSsoIdentityStore.ListGroupMembershipsForMemberRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.ListGroupMembershipsForMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For the specified member in the specified identity store, returns the list of all GroupMembership objects and returns results in paginated form. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.listGroupMembershipsForMember({
    xAmzTarget: XAmzTargetListGroupMembershipsForMember.AwsIdentityStoreListGroupMembershipsForMember,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.ListGroupMembershipsForMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .listGroupMembershipsForMember({
    xAmzTarget: XAmzTargetListGroupMembershipsForMember.AwsIdentityStoreListGroupMembershipsForMember,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGroupMembershipsForMember](src/models/xamz-target-list-group-memberships-for-member.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.listGroupMembershipsForMember(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.ListGroupMembershipsForMemberError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.listGroupMembershipsForMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.ListGroupMembershipsForMemberError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request: AwsSsoIdentityStore.ListGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.ListGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all groups in the identity store. Returns a paginated list of complete Group objects. Filtering for a Group by the DisplayName attribute is deprecated. Instead, use the GetGroupId API action. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.listGroups({
    xAmzTarget: XAmzTargetListGroups.AwsIdentityStoreListGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.ListGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .listGroups({ xAmzTarget: XAmzTargetListGroups.AwsIdentityStoreListGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGroups](src/models/xamz-target-list-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.listGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.ListGroupsError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.ListGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsers(request: AwsSsoIdentityStore.ListUsersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.ListUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all users in the identity store. Returns a paginated list of complete User objects. Filtering for a User by the UserName attribute is deprecated. Instead, use the GetUserId API action. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.listUsers({ xAmzTarget: XAmzTargetListUsers.AwsIdentityStoreListUsers });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.ListUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .listUsers({ xAmzTarget: XAmzTargetListUsers.AwsIdentityStoreListUsers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUsers](src/models/xamz-target-list-users.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.listUsers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.ListUsersError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.listUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.ListUsersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroup(request: AwsSsoIdentityStore.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.UpdateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified group metadata and attributes in the specified identity store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.updateGroup({
    xAmzTarget: XAmzTargetUpdateGroup.AwsIdentityStoreUpdateGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.UpdateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .updateGroup({ xAmzTarget: XAmzTargetUpdateGroup.AwsIdentityStoreUpdateGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGroup](src/models/xamz-target-update-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.updateGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.UpdateGroupError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.updateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.UpdateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUser(request: AwsSsoIdentityStore.UpdateUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsSsoIdentityStore.UpdateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified user metadata and attributes in the specified identity store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsSsoIdentityStore.updateUser({
    xAmzTarget: XAmzTargetUpdateUser.AwsIdentityStoreUpdateUser,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsSsoIdentityStore.UpdateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsSsoIdentityStore
  .updateUser({ xAmzTarget: XAmzTargetUpdateUser.AwsIdentityStoreUpdateUser })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateUser](src/models/xamz-target-update-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsSsoIdentityStore.updateUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsSsoIdentityStore.UpdateUserError](src/resources/aws-sso-identity-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsSsoIdentityStore.updateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsSsoIdentityStore.UpdateUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IdentityStoreApi

> Source: [IdentityStoreApi](src/resources/identity-store-api.ts)

<details>
<summary><code>describeIdentityStore(request: IdentityStoreApi.DescribeIdentityStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IdentityStoreApi.DescribeIdentityStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about the specified identity store, including its Amazon Resource Name (ARN) and network configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.identityStoreApi.describeIdentityStore({
    xAmzTarget: XAmzTargetAwsSingleSignOnIdentityStoreApi.AwsIdentityStoreDescribeIdentityStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type IdentityStoreApi.DescribeIdentityStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityStoreApi
  .describeIdentityStore({
    xAmzTarget: XAmzTargetAwsSingleSignOnIdentityStoreApi.AwsIdentityStoreDescribeIdentityStore,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnIdentityStoreApi](src/models/xamz-target-aws-single-sign-on-identity-store-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityStoreApi.describeIdentityStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IdentityStoreApi.DescribeIdentityStoreError](src/resources/identity-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityStoreApi.describeIdentityStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IdentityStoreApi.DescribeIdentityStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentityStores(request: IdentityStoreApi.ListIdentityStoresRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IdentityStoreApi.ListIdentityStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the identity stores that you have access to. This operation returns only the identity store ID and Amazon Resource Name (ARN) of each identity store. To obtain additional information about an identity store, call DescribeIdentityStore. This operation returns results in paginated form. Use the NextToken parameter to retrieve additional pages of results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.identityStoreApi.listIdentityStores({
    xAmzTarget: XAmzTargetListIdentityStores.AwsIdentityStoreListIdentityStores,
  });
} catch (err) {
  // TODO: Handle 'err' of type IdentityStoreApi.ListIdentityStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityStoreApi
  .listIdentityStores({ xAmzTarget: XAmzTargetListIdentityStores.AwsIdentityStoreListIdentityStores })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIdentityStores](src/models/xamz-target-list-identity-stores.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityStoreApi.listIdentityStores(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IdentityStoreApi.ListIdentityStoresError](src/resources/identity-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityStoreApi.listIdentityStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IdentityStoreApi.ListIdentityStoresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdentityStore(request: IdentityStoreApi.UpdateIdentityStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IdentityStoreApi.UpdateIdentityStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of the specified identity store, including its network configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.identityStoreApi.updateIdentityStore({
    xAmzTarget: XAmzTargetUpdateIdentityStore.AwsIdentityStoreUpdateIdentityStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type IdentityStoreApi.UpdateIdentityStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityStoreApi
  .updateIdentityStore({ xAmzTarget: XAmzTargetUpdateIdentityStore.AwsIdentityStoreUpdateIdentityStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateIdentityStore](src/models/xamz-target-update-identity-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityStoreApi.updateIdentityStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IdentityStoreApi.UpdateIdentityStoreError](src/resources/identity-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityStoreApi.updateIdentityStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IdentityStoreApi.UpdateIdentityStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Instance

> Source: [Instance](src/resources/instance.ts)

<details>
<summary><code>createInstance(request: Instance.CreateInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instance.CreateInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an instance of IAM Identity Center for a standalone Amazon Web Services account that is not managed by Organizations or a member Amazon Web Services account in an organization. You can create only one instance per account and across all Amazon Web Services Regions. The CreateInstance request is rejected if the following apply: The instance is created within the organization management account. An instance already exists in the same account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instance.createInstance({
    xAmzTarget: XAmzTargetAwsSingleSignOnInstanceApi.SwbExternalServiceCreateInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instance.CreateInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instance
  .createInstance({ xAmzTarget: XAmzTargetAwsSingleSignOnInstanceApi.SwbExternalServiceCreateInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnInstanceApi](src/models/xamz-target-aws-single-sign-on-instance-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instance.createInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instance.CreateInstanceError](src/resources/instance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instance.createInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instance.CreateInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstance(request: Instance.DeleteInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instance.DeleteInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the instance of IAM Identity Center. Only the account that owns the instance can call this API. Neither the delegated administrator nor member account can delete the organization instance, but those roles can delete their own instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instance.deleteInstance({
    xAmzTarget: XAmzTargetDeleteInstance.SwbExternalServiceDeleteInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instance.DeleteInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instance
  .deleteInstance({ xAmzTarget: XAmzTargetDeleteInstance.SwbExternalServiceDeleteInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstance](src/models/xamz-target-delete-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instance.deleteInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instance.DeleteInstanceError](src/resources/instance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instance.deleteInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instance.DeleteInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstance(request: Instance.DescribeInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instance.DescribeInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of an instance of IAM Identity Center. The status can be one of the following: CREATE_IN_PROGRESS - The instance is in the process of being created. When the instance is ready for use, DescribeInstance returns the status of ACTIVE. While the instance is in the CREATE_IN_PROGRESS state, you can call only DescribeInstance and DeleteInstance operations. DELETE_IN_PROGRESS - The instance is being deleted. Returns AccessDeniedException after the delete operation completes. ACTIVE - The instance is active.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instance.describeInstance({
    xAmzTarget: XAmzTargetDescribeInstance.SwbExternalServiceDescribeInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instance.DescribeInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instance
  .describeInstance({ xAmzTarget: XAmzTargetDescribeInstance.SwbExternalServiceDescribeInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeInstance](src/models/xamz-target-describe-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instance.describeInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instance.DescribeInstanceError](src/resources/instance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instance.describeInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instance.DescribeInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstances2(request: Instance.ListInstances2Request, options?: RequestOptions): ApiPromise&lt;undefined, Instance.ListInstances2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the details of the organization and account instances of IAM Identity Center that were created in or visible to the account calling this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instance.listInstances2({
    xAmzTarget: XAmzTargetListInstances.SwbExternalServiceListInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instance.ListInstances2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instance
  .listInstances2({ xAmzTarget: XAmzTargetListInstances.SwbExternalServiceListInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstances](src/models/xamz-target-list-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instance.listInstances2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instance.ListInstances2Error](src/resources/instance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instance.listInstances2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instance.ListInstances2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInstance(request: Instance.UpdateInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instance.UpdateInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the details for the instance of IAM Identity Center that is owned by the Amazon Web Services account. In a single UpdateInstance request, you can perform only one of the following operations: Update the encryption configuration of the instance by specifying EncryptionConfiguration. Enable permission sets for the instance by specifying PermissionSetsEnabled. If you specify both EncryptionConfiguration and PermissionSetsEnabled in a request, the request returns a ValidationException. To perform both operations, call UpdateInstance separately for each. You can make the two calls in parallel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instance.updateInstance({
    xAmzTarget: XAmzTargetUpdateInstance.SwbExternalServiceUpdateInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instance.UpdateInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instance
  .updateInstance({ xAmzTarget: XAmzTargetUpdateInstance.SwbExternalServiceUpdateInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInstance](src/models/xamz-target-update-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instance.updateInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instance.UpdateInstanceError](src/resources/instance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instance.updateInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instance.UpdateInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createToken(request?: Operations.CreateTokenRequest, options?: RequestOptions): ApiPromise&lt;CreateTokenResponse, Operations.CreateTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and returns access and refresh tokens for clients that are authenticated using client secrets. The access token can be used to fetch short-lived credentials for the assigned AWS accounts or to access application APIs using bearer authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createToken({
    body: {
      clientId: "_yzkThXVzLWVhc3QtMQEXAMPLECLIENTID",
      clientSecret: "VERYLONGSECRETeyJraWQiOiJrZXktMTU2NDAyODA5OSIsImFsZyI6IkhTMzg0In0",
      grantType: "urn:ietf:params:oauth:grant-type:device-code",
      deviceCode: "yJraWQiOiJrZXktMTU2Njk2ODA4OCIsImFsZyI6IkhTMzIn0EXAMPLEDEVICECODE",
    },
  });
  // TODO: Handle 'response' of type CreateTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createToken({
    body: {
      clientId: "_yzkThXVzLWVhc3QtMQEXAMPLECLIENTID",
      clientSecret: "VERYLONGSECRETeyJraWQiOiJrZXktMTU2NDAyODA5OSIsImFsZyI6IkhTMzg0In0",
      grantType: "urn:ietf:params:oauth:grant-type:device-code",
      deviceCode: "yJraWQiOiJrZXktMTU2Njk2ODA4OCIsImFsZyI6IkhTMzIn0EXAMPLEDEVICECODE",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TokenRequest](src/models/token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createToken(request)`

- **OnSuccess**: <code>[CreateTokenResponse](src/models/create-token-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTokenResponse, Operations.CreateTokenError&gt;</code>, with `result.value` of type <code>[CreateTokenResponse](src/models/create-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTokenWithIam(request?: Operations.CreateTokenWithIamRequest, options?: RequestOptions): ApiPromise&lt;CreateTokenWithIamResponse, Operations.CreateTokenWithIamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and returns access and refresh tokens for authorized client applications that are authenticated using any IAM entity, such as a service role or user. These tokens might contain defined scopes that specify permissions such as read:profile or write:data. Through downscoping, you can use the scopes parameter to request tokens with reduced permissions compared to the original client application's permissions or, if applicable, the refresh token's scopes. The access token can be used to fetch short-lived credentials for the assigned Amazon Web Services accounts or to access application APIs using bearer authentication. This API is used with Signature Version 4. For more information, see Amazon Web Services Signature Version 4 for API Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createTokenWithIam({
    body: {
      clientId: "arn:aws:sso::123456789012:application/ssoins-111111111111/apl-222222222222",
      grantType: "authorization_code",
      code: "yJraWQiOiJrZXktMTU2Njk2ODA4OCIsImFsZyI6IkhTMzg0In0EXAMPLEAUTHCODE",
      scope: ["openid", "aws", "sts:identity_context"],
      redirectUri: "https://mywebapp.example/redirect",
    },
  });
  // TODO: Handle 'response' of type CreateTokenWithIamResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTokenWithIamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createTokenWithIam({
    body: {
      clientId: "arn:aws:sso::123456789012:application/ssoins-111111111111/apl-222222222222",
      grantType: "authorization_code",
      code: "yJraWQiOiJrZXktMTU2Njk2ODA4OCIsImFsZyI6IkhTMzg0In0EXAMPLEAUTHCODE",
      scope: ["openid", "aws", "sts:identity_context"],
      redirectUri: "https://mywebapp.example/redirect",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTokenWithIamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TokenAwsIamTRequest](src/models/token-aws-iam-trequest.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createTokenWithIam(request)`

- **OnSuccess**: <code>[CreateTokenWithIamResponse](src/models/create-token-with-iam-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateTokenWithIamError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createTokenWithIam(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTokenWithIamResponse, Operations.CreateTokenWithIamError&gt;</code>, with `result.value` of type <code>[CreateTokenWithIamResponse](src/models/create-token-with-iam-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplicationProvider(request: Operations.DescribeApplicationProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeApplicationProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a provider that can be used to connect an Amazon Web Services managed application or customer managed application to IAM Identity Center.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeApplicationProvider({
    xAmzTarget: XAmzTargetDescribeApplicationProvider.SwbExternalServiceDescribeApplicationProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeApplicationProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeApplicationProvider({
    xAmzTarget: XAmzTargetDescribeApplicationProvider.SwbExternalServiceDescribeApplicationProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApplicationProvider](src/models/xamz-target-describe-application-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeApplicationProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeApplicationProviderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeApplicationProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeApplicationProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationAssignmentConfiguration(request: Operations.GetApplicationAssignmentConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetApplicationAssignmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration of PutApplicationAssignmentConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getApplicationAssignmentConfiguration({
    xAmzTarget:
      XAmzTargetGetApplicationAssignmentConfiguration.SwbExternalServiceGetApplicationAssignmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetApplicationAssignmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getApplicationAssignmentConfiguration({
    xAmzTarget:
      XAmzTargetGetApplicationAssignmentConfiguration.SwbExternalServiceGetApplicationAssignmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApplicationAssignmentConfiguration](src/models/xamz-target-get-application-assignment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getApplicationAssignmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetApplicationAssignmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getApplicationAssignmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetApplicationAssignmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationSessionConfiguration(request: Operations.GetApplicationSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetApplicationSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the session configuration for an application in IAM Identity Center. The session configuration determines how users can access an application. This includes whether user background sessions are enabled. User background sessions allow users to start a job on a supported Amazon Web Services managed application without having to remain signed in to an active session while the job runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getApplicationSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetApplicationSessionConfiguration.SwbExternalServiceGetApplicationSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetApplicationSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getApplicationSessionConfiguration({
    xAmzTarget:
      XAmzTargetGetApplicationSessionConfiguration.SwbExternalServiceGetApplicationSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApplicationSessionConfiguration](src/models/xamz-target-get-application-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getApplicationSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetApplicationSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getApplicationSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetApplicationSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoleCredentials(request: Operations.GetRoleCredentialsRequest, options?: RequestOptions): ApiPromise&lt;GetRoleCredentialsResponse, Operations.GetRoleCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the STS short-term credentials for a given role name that is assigned to the user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRoleCredentials({
    roleName: "some example string",
    accountId: "some example string",
    xAmzSsoBearerToken: "some example string",
  });
  // TODO: Handle 'response' of type GetRoleCredentialsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRoleCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRoleCredentials({
    roleName: "some example string",
    accountId: "some example string",
    xAmzSsoBearerToken: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRoleCredentialsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>roleName</code> | <code>string</code> | The friendly name of the role that is assigned to the user. |
| <code>accountId</code> | <code>string</code> | The identifier for the AWS account that is assigned to the user. |
| <code>xAmzSsoBearerToken</code> | <code>string</code> | The token issued by the CreateToken API call. For more information, see CreateToken in the IAM Identity Center OIDC API Reference Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRoleCredentials(request)`

- **OnSuccess**: <code>[GetRoleCredentialsResponse](src/models/get-role-credentials-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRoleCredentialsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRoleCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRoleCredentialsResponse, Operations.GetRoleCredentialsError&gt;</code>, with `result.value` of type <code>[GetRoleCredentialsResponse](src/models/get-role-credentials-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>isMemberInGroups2(request: Operations.IsMemberInGroups2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.IsMemberInGroups2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks the user's membership in all requested groups and returns if the member exists in all queried groups. If you have access to a member account, you can use this API operation from the member account. For more information, see Limiting access to the identity store from member accounts in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.isMemberInGroups2({
    xAmzTarget: XAmzTargetIsMemberInGroups.AwsIdentityStoreIsMemberInGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.IsMemberInGroups2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .isMemberInGroups2({ xAmzTarget: XAmzTargetIsMemberInGroups.AwsIdentityStoreIsMemberInGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetIsMemberInGroups](src/models/xamz-target-is-member-in-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.isMemberInGroups2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.IsMemberInGroups2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.isMemberInGroups2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.IsMemberInGroups2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAssignmentsForPrincipal(request: Operations.ListAccountAssignmentsForPrincipalRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAccountAssignmentsForPrincipalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the IAM Identity Center associated Amazon Web Services accounts that the principal has access to. This action must be called from the management account containing your organization instance of IAM Identity Center. This action is not valid for account instances of IAM Identity Center.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAccountAssignmentsForPrincipal({
    xAmzTarget:
      XAmzTargetListAccountAssignmentsForPrincipal.SwbExternalServiceListAccountAssignmentsForPrincipal,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountAssignmentsForPrincipalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAccountAssignmentsForPrincipal({
    xAmzTarget:
      XAmzTargetListAccountAssignmentsForPrincipal.SwbExternalServiceListAccountAssignmentsForPrincipal,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountAssignmentsForPrincipal](src/models/xamz-target-list-account-assignments-for-principal.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountAssignmentsForPrincipal(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAccountAssignmentsForPrincipalError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountAssignmentsForPrincipal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAccountAssignmentsForPrincipalError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountRoles(request: Operations.ListAccountRolesRequest, options?: RequestOptions): ApiPromise&lt;ListAccountRolesResponse, Operations.ListAccountRolesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all roles that are assigned to the user for a given AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAccountRoles({
    accountId: "some example string",
    xAmzSsoBearerToken: "some example string",
  });
  // TODO: Handle 'response' of type ListAccountRolesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAccountRoles({ accountId: "some example string", xAmzSsoBearerToken: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountRolesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The identifier for the AWS account that is assigned to the user. |
| <code>nextToken?</code> | <code>string</code> | The page token from the previous response output when you request subsequent pages. |
| <code>maxResult?</code> | <code>number</code> | The number of items that clients can request per page. |
| <code>xAmzSsoBearerToken</code> | <code>string</code> | The token issued by the CreateToken API call. For more information, see CreateToken in the IAM Identity Center OIDC API Reference Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountRoles(request)`

- **OnSuccess**: <code>[ListAccountRolesResponse](src/models/list-account-roles-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAccountRolesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountRolesResponse, Operations.ListAccountRolesError&gt;</code>, with `result.value` of type <code>[ListAccountRolesResponse](src/models/list-account-roles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccounts(request: Operations.ListAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListAccountsResponse, Operations.ListAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the administrator of the account. For more information, see Assign User Access in the IAM Identity Center User Guide. This operation returns a paginated response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAccounts({ xAmzSsoBearerToken: "some example string" });
  // TODO: Handle 'response' of type ListAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAccounts({ xAmzSsoBearerToken: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | (Optional) When requesting subsequent pages, this is the page token from the previous response output. |
| <code>maxResult?</code> | <code>number</code> | This is the number of items clients can request per page. |
| <code>xAmzSsoBearerToken</code> | <code>string</code> | The token issued by the CreateToken API call. For more information, see CreateToken in the IAM Identity Center OIDC API Reference Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccounts(request)`

- **OnSuccess**: <code>[ListAccountsResponse](src/models/list-accounts-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAccountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountsResponse, Operations.ListAccountsError&gt;</code>, with `result.value` of type <code>[ListAccountsResponse](src/models/list-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationProviders(request: Operations.ListApplicationProvidersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListApplicationProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the application providers configured in the IAM Identity Center identity store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listApplicationProviders({
    xAmzTarget: XAmzTargetListApplicationProviders.SwbExternalServiceListApplicationProviders,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListApplicationProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listApplicationProviders({
    xAmzTarget: XAmzTargetListApplicationProviders.SwbExternalServiceListApplicationProviders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplicationProviders](src/models/xamz-target-list-application-providers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listApplicationProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListApplicationProvidersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listApplicationProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListApplicationProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>logout(request: Operations.LogoutRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.LogoutError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the locally stored SSO tokens from the client-side cache and sends an API call to the IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center sign in session. If a user uses IAM Identity Center to access the AWS CLI, the user’s IAM Identity Center sign in session is used to obtain an IAM session, as specified in the corresponding IAM Identity Center permission set. More specifically, IAM Identity Center assumes an IAM role in the target account on behalf of the user, and the corresponding temporary AWS credentials are returned to the client. After user logout, any existing IAM role sessions that were created by using IAM Identity Center permission sets continue based on the duration configured in the permission set. For more information, see User authentications in the IAM Identity Center User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.logout({ xAmzSsoBearerToken: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.LogoutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.logout({ xAmzSsoBearerToken: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzSsoBearerToken</code> | <code>string</code> | The token issued by the CreateToken API call. For more information, see CreateToken in the IAM Identity Center OIDC API Reference Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.logout(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.LogoutError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.logout(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.LogoutError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>provisionPermissionSet2(request: Operations.ProvisionPermissionSet2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ProvisionPermissionSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The process by which a specified permission set is provisioned to the specified target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.provisionPermissionSet2({
    xAmzTarget: XAmzTargetProvisionPermissionSet.SwbExternalServiceProvisionPermissionSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ProvisionPermissionSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .provisionPermissionSet2({
    xAmzTarget: XAmzTargetProvisionPermissionSet.SwbExternalServiceProvisionPermissionSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetProvisionPermissionSet](src/models/xamz-target-provision-permission-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.provisionPermissionSet2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ProvisionPermissionSet2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.provisionPermissionSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ProvisionPermissionSet2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApplicationAssignmentConfiguration(request: Operations.PutApplicationAssignmentConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutApplicationAssignmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configure how users gain access to an application. If AssignmentsRequired is true (default value), users don’t have access to the application unless an assignment is created using the CreateApplicationAssignment API. If false, all users have access to the application. If an assignment is created using CreateApplicationAssignment., the user retains access if AssignmentsRequired is set to true.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putApplicationAssignmentConfiguration({
    xAmzTarget:
      XAmzTargetPutApplicationAssignmentConfiguration.SwbExternalServicePutApplicationAssignmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutApplicationAssignmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putApplicationAssignmentConfiguration({
    xAmzTarget:
      XAmzTargetPutApplicationAssignmentConfiguration.SwbExternalServicePutApplicationAssignmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutApplicationAssignmentConfiguration](src/models/xamz-target-put-application-assignment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putApplicationAssignmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutApplicationAssignmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putApplicationAssignmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutApplicationAssignmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApplicationSessionConfiguration(request: Operations.PutApplicationSessionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutApplicationSessionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the session configuration for an application in IAM Identity Center. The session configuration determines how users can access an application. This includes whether user background sessions are enabled. User background sessions allow users to start a job on a supported Amazon Web Services managed application without having to remain signed in to an active session while the job runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putApplicationSessionConfiguration({
    xAmzTarget:
      XAmzTargetPutApplicationSessionConfiguration.SwbExternalServicePutApplicationSessionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutApplicationSessionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putApplicationSessionConfiguration({
    xAmzTarget:
      XAmzTargetPutApplicationSessionConfiguration.SwbExternalServicePutApplicationSessionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutApplicationSessionConfiguration](src/models/xamz-target-put-application-session-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putApplicationSessionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutApplicationSessionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putApplicationSessionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutApplicationSessionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerClient(request?: Operations.RegisterClientRequest, options?: RequestOptions): ApiPromise&lt;RegisterClientResponse, Operations.RegisterClientError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a public client with IAM Identity Center. This allows clients to perform authorization using the authorization code grant with Proof Key for Code Exchange (PKCE) or the device code grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.registerClient({
    body: {
      clientName: "My IDE Plugin",
      clientType: "public",
      scopes: ["sso:account:access", "codewhisperer:completions"],
      redirectUris: ["127.0.0.1:PORT/oauth/callback"],
      grantTypes: ["authorization_code", "refresh_token"],
      issuerUrl: "https://identitycenter.amazonaws.com/ssoins-1111111111111111",
      entitledApplicationArn:
        "arn:aws:sso::ACCOUNTID:application/ssoins-1111111111111111/apl-1111111111111111",
    },
  });
  // TODO: Handle 'response' of type RegisterClientResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterClientError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .registerClient({
    body: {
      clientName: "My IDE Plugin",
      clientType: "public",
      scopes: ["sso:account:access", "codewhisperer:completions"],
      redirectUris: ["127.0.0.1:PORT/oauth/callback"],
      grantTypes: ["authorization_code", "refresh_token"],
      issuerUrl: "https://identitycenter.amazonaws.com/ssoins-1111111111111111",
      entitledApplicationArn:
        "arn:aws:sso::ACCOUNTID:application/ssoins-1111111111111111/apl-1111111111111111",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterClientResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClientRegisterRequest](src/models/client-register-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerClient(request)`

- **OnSuccess**: <code>[RegisterClientResponse](src/models/register-client-response.ts)</code>
- **OnError**: throws <code>[Operations.RegisterClientError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerClient(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterClientResponse, Operations.RegisterClientError&gt;</code>, with `result.value` of type <code>[RegisterClientResponse](src/models/register-client-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDeviceAuthorization(request?: Operations.StartDeviceAuthorizationRequest, options?: RequestOptions): ApiPromise&lt;StartDeviceAuthorizationResponse, Operations.StartDeviceAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates device authorization by requesting a pair of verification codes from the authorization service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startDeviceAuthorization({
    body: {
      clientId: "_yzkThXVzLWVhc3QtMQEXAMPLECLIENTID",
      clientSecret: "VERYLONGSECRETeyJraWQiOiJrZXktMTU2NDAyODA5OSIsImFsZyI6IkhTMzg0In0",
      startUrl: "https://identitycenter.amazonaws.com/ssoins-111111111111",
    },
  });
  // TODO: Handle 'response' of type StartDeviceAuthorizationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDeviceAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDeviceAuthorization({
    body: {
      clientId: "_yzkThXVzLWVhc3QtMQEXAMPLECLIENTID",
      clientSecret: "VERYLONGSECRETeyJraWQiOiJrZXktMTU2NDAyODA5OSIsImFsZyI6IkhTMzg0In0",
      startUrl: "https://identitycenter.amazonaws.com/ssoins-111111111111",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDeviceAuthorizationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeviceAuthorizationRequest](src/models/device-authorization-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDeviceAuthorization(request)`

- **OnSuccess**: <code>[StartDeviceAuthorizationResponse](src/models/start-device-authorization-response.ts)</code>
- **OnError**: throws <code>[Operations.StartDeviceAuthorizationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDeviceAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDeviceAuthorizationResponse, Operations.StartDeviceAuthorizationError&gt;</code>, with `result.value` of type <code>[StartDeviceAuthorizationResponse](src/models/start-device-authorization-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Region

> Source: [Region](src/resources/region.ts)

<details>
<summary><code>addRegion(request: Region.AddRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Region.AddRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a Region to an IAM Identity Center instance. This operation initiates an asynchronous workflow to replicate the IAM Identity Center instance to the target Region. The Region status is set to ADDING at first and changes to ACTIVE when the workflow completes. To use this operation, your IAM Identity Center instance and the target Region must meet the requirements described in the IAM Identity Center User Guide. The following actions are related to AddRegion: RemoveRegion DescribeRegion ListRegions

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.region.addRegion({
    xAmzTarget: XAmzTargetAwsSingleSignOnRegionApi.SwbExternalServiceAddRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Region.AddRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.region
  .addRegion({ xAmzTarget: XAmzTargetAwsSingleSignOnRegionApi.SwbExternalServiceAddRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnRegionApi](src/models/xamz-target-aws-single-sign-on-region-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.region.addRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Region.AddRegionError](src/resources/region.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.region.addRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Region.AddRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRegion(request: Region.DescribeRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Region.DescribeRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a specific Region enabled in an IAM Identity Center instance. Details include the Region name, current status (ACTIVE, ADDING, or REMOVING), the date when the Region was added, and whether it is the primary Region. The request must be made from one of the enabled Regions of the IAM Identity Center instance. The following actions are related to DescribeRegion: AddRegion RemoveRegion ListRegions

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.region.describeRegion({
    xAmzTarget: XAmzTargetDescribeRegion.SwbExternalServiceDescribeRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Region.DescribeRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.region
  .describeRegion({ xAmzTarget: XAmzTargetDescribeRegion.SwbExternalServiceDescribeRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRegion](src/models/xamz-target-describe-region.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.region.describeRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Region.DescribeRegionError](src/resources/region.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.region.describeRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Region.DescribeRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRegions(request: Region.ListRegionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Region.ListRegionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all enabled Regions of an IAM Identity Center instance, including those that are being added or removed. This operation returns Regions with ACTIVE, ADDING, or REMOVING status. The following actions are related to ListRegions: AddRegion RemoveRegion DescribeRegion

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.region.listRegions({ xAmzTarget: XAmzTargetListRegions.SwbExternalServiceListRegions });
} catch (err) {
  // TODO: Handle 'err' of type Region.ListRegionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.region
  .listRegions({ xAmzTarget: XAmzTargetListRegions.SwbExternalServiceListRegions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRegions](src/models/xamz-target-list-regions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.region.listRegions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Region.ListRegionsError](src/resources/region.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.region.listRegions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Region.ListRegionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeRegion(request: Region.RemoveRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Region.RemoveRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an additional Region from an IAM Identity Center instance. This operation initiates an asynchronous workflow to clean up IAM Identity Center resources in the specified additional Region. The Region status is set to REMOVING and the Region record is deleted when the workflow completes. The request must be made from the primary Region. The target Region cannot be the primary Region, and no other add or remove Region workflows can be in progress. The following actions are related to RemoveRegion: AddRegion DescribeRegion ListRegions

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.region.removeRegion({ xAmzTarget: XAmzTargetRemoveRegion.SwbExternalServiceRemoveRegion });
} catch (err) {
  // TODO: Handle 'err' of type Region.RemoveRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.region
  .removeRegion({ xAmzTarget: XAmzTargetRemoveRegion.SwbExternalServiceRemoveRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveRegion](src/models/xamz-target-remove-region.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.region.removeRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Region.RemoveRegionError](src/resources/region.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.region.removeRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Region.RemoveRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrustedTokenIssuer

> Source: [TrustedTokenIssuer](src/resources/trusted-token-issuer.ts)

<details>
<summary><code>createTrustedTokenIssuer(request: TrustedTokenIssuer.CreateTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrustedTokenIssuer.CreateTrustedTokenIssuerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connection to a trusted token issuer in an instance of IAM Identity Center. A trusted token issuer enables trusted identity propagation to be used with applications that authenticate outside of Amazon Web Services. This trusted token issuer describes an external identity provider (IdP) that can generate claims or assertions in the form of access tokens for a user. Applications enabled for IAM Identity Center can use these tokens for authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustedTokenIssuer.createTrustedTokenIssuer({
    xAmzTarget: XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi.SwbExternalServiceCreateTrustedTokenIssuer,
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustedTokenIssuer.CreateTrustedTokenIssuerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedTokenIssuer
  .createTrustedTokenIssuer({
    xAmzTarget: XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi.SwbExternalServiceCreateTrustedTokenIssuer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSingleSignOnTrustedTokenIssuerApi](src/models/xamz-target-aws-single-sign-on-trusted-token-issuer-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedTokenIssuer.createTrustedTokenIssuer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustedTokenIssuer.CreateTrustedTokenIssuerError](src/resources/trusted-token-issuer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedTokenIssuer.createTrustedTokenIssuer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustedTokenIssuer.CreateTrustedTokenIssuerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrustedTokenIssuer(request: TrustedTokenIssuer.DeleteTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrustedTokenIssuer.DeleteTrustedTokenIssuerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a trusted token issuer configuration from an instance of IAM Identity Center. Deleting this trusted token issuer configuration will cause users to lose access to any applications that are configured to use the trusted token issuer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustedTokenIssuer.deleteTrustedTokenIssuer({
    xAmzTarget: XAmzTargetDeleteTrustedTokenIssuer.SwbExternalServiceDeleteTrustedTokenIssuer,
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustedTokenIssuer.DeleteTrustedTokenIssuerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedTokenIssuer
  .deleteTrustedTokenIssuer({
    xAmzTarget: XAmzTargetDeleteTrustedTokenIssuer.SwbExternalServiceDeleteTrustedTokenIssuer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTrustedTokenIssuer](src/models/xamz-target-delete-trusted-token-issuer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedTokenIssuer.deleteTrustedTokenIssuer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustedTokenIssuer.DeleteTrustedTokenIssuerError](src/resources/trusted-token-issuer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedTokenIssuer.deleteTrustedTokenIssuer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustedTokenIssuer.DeleteTrustedTokenIssuerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrustedTokenIssuer(request: TrustedTokenIssuer.DescribeTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrustedTokenIssuer.DescribeTrustedTokenIssuerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a trusted token issuer configuration stored in an instance of IAM Identity Center. Details include the name of the trusted token issuer, the issuer URL, and the path of the source attribute and the destination attribute for a trusted token issuer configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustedTokenIssuer.describeTrustedTokenIssuer({
    xAmzTarget: XAmzTargetDescribeTrustedTokenIssuer.SwbExternalServiceDescribeTrustedTokenIssuer,
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustedTokenIssuer.DescribeTrustedTokenIssuerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedTokenIssuer
  .describeTrustedTokenIssuer({
    xAmzTarget: XAmzTargetDescribeTrustedTokenIssuer.SwbExternalServiceDescribeTrustedTokenIssuer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTrustedTokenIssuer](src/models/xamz-target-describe-trusted-token-issuer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedTokenIssuer.describeTrustedTokenIssuer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustedTokenIssuer.DescribeTrustedTokenIssuerError](src/resources/trusted-token-issuer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedTokenIssuer.describeTrustedTokenIssuer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustedTokenIssuer.DescribeTrustedTokenIssuerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrustedTokenIssuers(request: TrustedTokenIssuer.ListTrustedTokenIssuersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrustedTokenIssuer.ListTrustedTokenIssuersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the trusted token issuers configured in an instance of IAM Identity Center.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustedTokenIssuer.listTrustedTokenIssuers({
    xAmzTarget: XAmzTargetListTrustedTokenIssuers.SwbExternalServiceListTrustedTokenIssuers,
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustedTokenIssuer.ListTrustedTokenIssuersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedTokenIssuer
  .listTrustedTokenIssuers({
    xAmzTarget: XAmzTargetListTrustedTokenIssuers.SwbExternalServiceListTrustedTokenIssuers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTrustedTokenIssuers](src/models/xamz-target-list-trusted-token-issuers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedTokenIssuer.listTrustedTokenIssuers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustedTokenIssuer.ListTrustedTokenIssuersError](src/resources/trusted-token-issuer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedTokenIssuer.listTrustedTokenIssuers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustedTokenIssuer.ListTrustedTokenIssuersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTrustedTokenIssuer(request: TrustedTokenIssuer.UpdateTrustedTokenIssuerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrustedTokenIssuer.UpdateTrustedTokenIssuerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name of the trusted token issuer, or the path of a source attribute or destination attribute for a trusted token issuer configuration. Updating this trusted token issuer configuration might cause users to lose access to any applications that are configured to use the trusted token issuer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustedTokenIssuer.updateTrustedTokenIssuer({
    xAmzTarget: XAmzTargetUpdateTrustedTokenIssuer.SwbExternalServiceUpdateTrustedTokenIssuer,
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustedTokenIssuer.UpdateTrustedTokenIssuerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedTokenIssuer
  .updateTrustedTokenIssuer({
    xAmzTarget: XAmzTargetUpdateTrustedTokenIssuer.SwbExternalServiceUpdateTrustedTokenIssuer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTrustedTokenIssuer](src/models/xamz-target-update-trusted-token-issuer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedTokenIssuer.updateTrustedTokenIssuer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustedTokenIssuer.UpdateTrustedTokenIssuerError](src/resources/trusted-token-issuer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedTokenIssuer.updateTrustedTokenIssuer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustedTokenIssuer.UpdateTrustedTokenIssuerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamIdentityCenterError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

