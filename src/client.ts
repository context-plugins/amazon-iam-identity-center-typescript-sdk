import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApplicationAccessScope } from "./resources/application-access-scope.js";
import { ApplicationApi } from "./resources/application-api.js";
import { ApplicationAssignmentApi } from "./resources/application-assignment-api.js";
import { ApplicationAuthenticationMethod } from "./resources/application-authentication-method.js";
import { ApplicationGrant } from "./resources/application-grant.js";
import { AwsSingleSignOnAdmin } from "./resources/aws-single-sign-on-admin.js";
import { AwsSsoIdentityStore } from "./resources/aws-sso-identity-store.js";
import { IdentityStoreApi } from "./resources/identity-store-api.js";
import { Instance } from "./resources/instance.js";
import { Operations } from "./resources/operations.js";
import { Region } from "./resources/region.js";
import { TrustedTokenIssuer } from "./resources/trusted-token-issuer.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Single Sign-On. 4 operation(s).
 */
export class AmazonIamIdentityCenterClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #applicationAccessScope?: ApplicationAccessScope;
  #applicationApi?: ApplicationApi;
  #applicationAssignmentApi?: ApplicationAssignmentApi;
  #applicationAuthenticationMethod?: ApplicationAuthenticationMethod;
  #applicationGrant?: ApplicationGrant;
  #awsSingleSignOnAdmin?: AwsSingleSignOnAdmin;
  #awsSsoIdentityStore?: AwsSsoIdentityStore;
  #identityStoreApi?: IdentityStoreApi;
  #instance?: Instance;
  #operations?: Operations;
  #region?: Region;
  #trustedTokenIssuer?: TrustedTokenIssuer;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IAM_IDENTITY_CENTER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIamIdentityCenterClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get applicationAccessScope(): ApplicationAccessScope {
    return (this.#applicationAccessScope ??= new ApplicationAccessScope(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get applicationApi(): ApplicationApi {
    return (this.#applicationApi ??= new ApplicationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get applicationAssignmentApi(): ApplicationAssignmentApi {
    return (this.#applicationAssignmentApi ??= new ApplicationAssignmentApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get applicationAuthenticationMethod(): ApplicationAuthenticationMethod {
    return (this.#applicationAuthenticationMethod ??= new ApplicationAuthenticationMethod(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get applicationGrant(): ApplicationGrant {
    return (this.#applicationGrant ??= new ApplicationGrant(this.#rawClient, this.#servers, this.#auth));
  }

  get awsSingleSignOnAdmin(): AwsSingleSignOnAdmin {
    return (this.#awsSingleSignOnAdmin ??= new AwsSingleSignOnAdmin(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get awsSsoIdentityStore(): AwsSsoIdentityStore {
    return (this.#awsSsoIdentityStore ??= new AwsSsoIdentityStore(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get identityStoreApi(): IdentityStoreApi {
    return (this.#identityStoreApi ??= new IdentityStoreApi(this.#rawClient, this.#servers, this.#auth));
  }

  get instance(): Instance {
    return (this.#instance ??= new Instance(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get region(): Region {
    return (this.#region ??= new Region(this.#rawClient, this.#servers, this.#auth));
  }

  get trustedTokenIssuer(): TrustedTokenIssuer {
    return (this.#trustedTokenIssuer ??= new TrustedTokenIssuer(this.#rawClient, this.#servers, this.#auth));
  }
}
