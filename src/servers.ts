import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsSingleSignOnAwsSsoIdentityStoreApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
  quaternary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://sso.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsSingleSignOnAwsSsoIdentityStoreApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://identitystore.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://portal.sso.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  quaternary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://oidc.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsSingleSignOnAwsSsoIdentityStoreApi: resolveBaseUrl(
      defaultAwsSingleSignOnAwsSsoIdentityStoreApiServer(options),
    ),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
    quaternary: resolveBaseUrl(quaternaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsSingleSignOnAwsSsoIdentityStoreApi: (subPath) => ({
      baseUrl: base.defaultAwsSingleSignOnAwsSsoIdentityStoreApi,
      subPath,
    }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
    quaternary: (subPath) => ({ baseUrl: base.quaternary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsSingleSignOnAwsSsoIdentityStoreApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsSingleSignOnAwsSsoIdentityStoreApi.baseUrl.decode(
      options.serverOptions?.defaultAwsSingleSignOnAwsSsoIdentityStoreApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsSingleSignOnAwsSsoIdentityStoreApi.region.decode(
        options.serverOptions?.defaultAwsSingleSignOnAwsSsoIdentityStoreApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

function quaternaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quaternary.baseUrl.decode(options.serverOptions?.quaternary?.baseUrl),
    variables: { region: serverSchemas.quaternary.region.decode(options.serverOptions?.quaternary?.region) },
  };
}
