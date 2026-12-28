import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@netlify/runtime-utils/dist/main.cjs
var require_main = __commonJS({
  "node_modules/@netlify/runtime-utils/dist/main.cjs"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var main_exports = {};
    __export(main_exports, {
      base64Decode: () => base64Decode,
      base64Encode: () => base64Encode,
      getEnvironment: () => getEnvironment,
      parseDurationMs: () => parseDurationMs,
      parseSizeMB: () => parseSizeMB
    });
    module.exports = __toCommonJS(main_exports);
    var getString = (input) => typeof input === "string" ? input : JSON.stringify(input);
    var base64Decode = globalThis.Buffer ? (input) => Buffer.from(input, "base64").toString() : (input) => atob(input);
    var base64Encode = globalThis.Buffer ? (input) => Buffer.from(getString(input)).toString("base64") : (input) => btoa(getString(input));
    var UNIT_TO_MS = { ms: 1, s: 1e3, m: 60 * 1e3, h: 60 * 60 * 1e3, d: 24 * 60 * 60 * 1e3 };
    var PATTERN = /^(\d+(?:\.\d+)?)\s*(ms|s|m|h|d)$/;
    var parseDurationMs = (input) => {
      if (typeof input === "number") {
        return input;
      }
      const match = PATTERN.exec(input.trim().toLowerCase());
      if (!match) {
        return Number.NaN;
      }
      const [, value, unit] = match;
      return parseFloat(value) * UNIT_TO_MS[unit];
    };
    var getEnvironment = () => {
      const { Deno, Netlify, process: process2 } = globalThis;
      return Netlify?.env ?? Deno?.env ?? {
        delete: (key) => delete process2?.env[key],
        get: (key) => process2?.env[key],
        has: (key) => Boolean(process2?.env[key]),
        set: (key, value) => {
          if (process2?.env) {
            process2.env[key] = value;
          }
        },
        toObject: () => process2?.env ?? {}
      };
    };
    var UNIT_TO_MB = { mb: 1, gb: 1024 };
    var PATTERN2 = /^(\d+(?:\.\d+)?)\s*(mb|gb)?$/;
    var parseSizeMB = (input) => {
      if (typeof input === "number") {
        return input;
      }
      const match = PATTERN2.exec(input.trim().toLowerCase());
      if (!match) {
        return Number.NaN;
      }
      const [, value, unit = "mb"] = match;
      return parseFloat(value) * UNIT_TO_MB[unit];
    };
  }
});

// node_modules/@netlify/otel/dist/main.cjs
var require_main2 = __commonJS({
  "node_modules/@netlify/otel/dist/main.cjs"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var main_exports = {};
    __export(main_exports, {
      getTracer: () => getTracer,
      shutdownTracers: () => shutdownTracers,
      withActiveSpan: () => withActiveSpan
    });
    module.exports = __toCommonJS(main_exports);
    var GET_TRACER = "__netlify__getTracer";
    var SHUTDOWN_TRACERS = "__netlify__shutdownTracers";
    var getTracer = (name, version) => {
      return globalThis[GET_TRACER]?.(name, version);
    };
    var shutdownTracers = async () => {
      return globalThis[SHUTDOWN_TRACERS]?.();
    };
    function withActiveSpan(tracer, name, optionsOrFn, contextOrFn, fn) {
      const func = typeof contextOrFn === "function" ? contextOrFn : typeof optionsOrFn === "function" ? optionsOrFn : fn;
      if (!func) {
        throw new Error("function to execute with active span is missing");
      }
      if (!tracer) {
        return func();
      }
      return tracer.withActiveSpan(name, optionsOrFn, contextOrFn, func);
    }
  }
});

// node_modules/@netlify/blobs/dist/main.cjs
var require_main3 = __commonJS({
  "node_modules/@netlify/blobs/dist/main.cjs"(exports, module) {
    "use strict";
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var main_exports = {};
    __export(main_exports, {
      connectLambda: () => connectLambda,
      getDeployStore: () => getDeployStore,
      getStore: () => getStore,
      listStores: () => listStores,
      setEnvironmentContext: () => setEnvironmentContext
    });
    module.exports = __toCommonJS(main_exports);
    var import_runtime_utils = require_main();
    var getEnvironmentContext = () => {
      const context = globalThis.netlifyBlobsContext || (0, import_runtime_utils.getEnvironment)().get("NETLIFY_BLOBS_CONTEXT");
      if (typeof context !== "string" || !context) {
        return {};
      }
      const data = (0, import_runtime_utils.base64Decode)(context);
      try {
        return JSON.parse(data);
      } catch {
      }
      return {};
    };
    var setEnvironmentContext = (context) => {
      const encodedContext = (0, import_runtime_utils.base64Encode)(JSON.stringify(context));
      (0, import_runtime_utils.getEnvironment)().set("NETLIFY_BLOBS_CONTEXT", encodedContext);
    };
    var MissingBlobsEnvironmentError = class extends Error {
      constructor(requiredProperties) {
        super(
          `The environment has not been configured to use Netlify Blobs. To use it manually, supply the following properties when creating a store: ${requiredProperties.join(
            ", "
          )}`
        );
        this.name = "MissingBlobsEnvironmentError";
      }
    };
    var import_runtime_utils2 = require_main();
    var connectLambda = (event) => {
      const rawData = (0, import_runtime_utils2.base64Decode)(event.blobs);
      const data = JSON.parse(rawData);
      const environmentContext = {
        deployID: event.headers["x-nf-deploy-id"],
        edgeURL: data.url,
        siteID: event.headers["x-nf-site-id"],
        token: data.token
      };
      setEnvironmentContext(environmentContext);
    };
    var BlobsConsistencyError = class extends Error {
      constructor() {
        super(
          `Netlify Blobs has failed to perform a read using strong consistency because the environment has not been configured with a 'uncachedEdgeURL' property`
        );
        this.name = "BlobsConsistencyError";
      }
    };
    var import_runtime_utils3 = require_main();
    var BASE64_PREFIX = "b64;";
    var METADATA_HEADER_INTERNAL = "x-amz-meta-user";
    var METADATA_HEADER_EXTERNAL = "netlify-blobs-metadata";
    var METADATA_MAX_SIZE = 2 * 1024;
    var encodeMetadata = (metadata) => {
      if (!metadata) {
        return null;
      }
      const encodedObject = (0, import_runtime_utils3.base64Encode)(JSON.stringify(metadata));
      const payload = `b64;${encodedObject}`;
      if (METADATA_HEADER_EXTERNAL.length + payload.length > METADATA_MAX_SIZE) {
        throw new Error("Metadata object exceeds the maximum size");
      }
      return payload;
    };
    var decodeMetadata = (header) => {
      if (!header?.startsWith(BASE64_PREFIX)) {
        return {};
      }
      const encodedData = header.slice(BASE64_PREFIX.length);
      const decodedData = (0, import_runtime_utils3.base64Decode)(encodedData);
      const metadata = JSON.parse(decodedData);
      return metadata;
    };
    var getMetadataFromResponse = (response) => {
      if (!response.headers) {
        return {};
      }
      const value = response.headers.get(METADATA_HEADER_EXTERNAL) || response.headers.get(METADATA_HEADER_INTERNAL);
      try {
        return decodeMetadata(value);
      } catch {
        throw new Error(
          "An internal error occurred while trying to retrieve the metadata for an entry. Please try updating to the latest version of the Netlify Blobs client."
        );
      }
    };
    var REGION_AUTO = "auto";
    var regions = {
      "us-east-1": true,
      "us-east-2": true,
      "eu-central-1": true,
      "ap-southeast-1": true,
      "ap-southeast-2": true
    };
    var isValidRegion = (input) => Object.keys(regions).includes(input);
    var InvalidBlobsRegionError = class extends Error {
      constructor(region) {
        super(
          `${region} is not a supported Netlify Blobs region. Supported values are: ${Object.keys(regions).join(", ")}.`
        );
        this.name = "InvalidBlobsRegionError";
      }
    };
    var import_runtime_utils4 = require_main();
    var import_node_process = __toESM2(__require("process"), 1);
    var import_otel = require_main2();
    var NF_ERROR = "x-nf-error";
    var NF_REQUEST_ID = "x-nf-request-id";
    var DEPLOY_STORE_PREFIX = "deploy:";
    var SITE_STORE_PREFIX = "site:";
    var isDeniedWrite = (res, { method, storeName }) => (res.status === 401 || res.status === 403) && (method === "put" || method === "delete") && storeName !== void 0 && !storeName.startsWith(DEPLOY_STORE_PREFIX);
    var blobsErrorMessage = (res, context, responseBody) => {
      let details = res.headers.get(NF_ERROR) || `${res.status} status code`;
      if (res.headers.has(NF_REQUEST_ID)) {
        details += `, ID: ${res.headers.get(NF_REQUEST_ID)}`;
      }
      if (isDeniedWrite(res, context)) {
        const storeName = context.storeName?.startsWith(SITE_STORE_PREFIX) ? context.storeName.slice(SITE_STORE_PREFIX.length) : context.storeName;
        const summary = `Netlify Blobs could not write to store '${storeName}' (${details}).`;
        if (context.edgeAccess) {
          return summary;
        }
        return `${summary} Builds and build plugins can only write to deploy-specific stores: use 'getDeployStore' instead of 'getStore', or pass a 'token' with write access to the store. If this code is not running in a build, check that the token and site ID are valid. See https://docs.netlify.com/build/data-and-storage/netlify-blobs/#deploy-specific-stores`;
      }
      let message = `Netlify Blobs has generated an internal error (${details})`;
      if (!res.headers.get(NF_ERROR) && responseBody) {
        message += `: ${responseBody}`;
      }
      return message;
    };
    var BlobsInternalError = class extends Error {
      constructor(res, context = {}, responseBody) {
        super(blobsErrorMessage(res, context, responseBody));
        this.name = "BlobsInternalError";
        this.status = res.status;
        this.responseBody = responseBody;
      }
    };
    var createBlobsInternalError = async (res, context = {}) => {
      const responseBody = await res.clone().text().catch(() => void 0);
      return new BlobsInternalError(res, context, responseBody);
    };
    var discardBody = async (res) => {
      await res.body?.cancel().catch(() => {
      });
    };
    var collectIterator = async (iterator) => {
      const result = [];
      for await (const item of iterator) {
        result.push(item);
      }
      return result;
    };
    function withSpan(span, name, fn) {
      if (span) return fn(span);
      return (0, import_otel.withActiveSpan)((0, import_otel.getTracer)(), name, (span2) => {
        return fn(span2);
      });
    }
    var DEFAULT_RETRY_DELAY = (0, import_runtime_utils4.getEnvironment)().get("NODE_ENV") === "test" ? 1 : 5e3;
    var MIN_RETRY_DELAY = 1e3;
    var MAX_RETRY = 5;
    var RATE_LIMIT_HEADER = "X-RateLimit-Reset";
    var fetchAndRetry = async (fetch, url, options, attemptsLeft = MAX_RETRY, getRetryUrl) => {
      try {
        const res = await fetch(url, options);
        const isRetryable = res.status === 429 || res.status >= 500 || getRetryUrl !== void 0 && res.status === 403;
        if (attemptsLeft > 0 && isRetryable) {
          await discardBody(res);
          const delay = getDelay(res.headers.get(RATE_LIMIT_HEADER));
          await sleep(delay);
          const retryUrl = getRetryUrl ? await getRetryUrl() : url;
          return fetchAndRetry(fetch, retryUrl, options, attemptsLeft - 1, getRetryUrl);
        }
        return res;
      } catch (error) {
        if (attemptsLeft === 0) {
          throw error;
        }
        const delay = getDelay();
        await sleep(delay);
        const retryUrl = getRetryUrl ? await getRetryUrl() : url;
        return fetchAndRetry(fetch, retryUrl, options, attemptsLeft - 1, getRetryUrl);
      }
    };
    var getDelay = (rateLimitReset) => {
      if (!rateLimitReset) {
        return DEFAULT_RETRY_DELAY;
      }
      return Math.max(Number(rateLimitReset) * 1e3 - Date.now(), MIN_RETRY_DELAY);
    };
    var sleep = (ms) => new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
    var SIGNED_URL_ACCEPT_HEADER = "application/json;type=signed-url";
    var Client = class {
      /**
       * Whether requests reach Blobs through the edge rather than the API. Only
       * runtime environments are given an edge URL.
       */
      get edgeAccess() {
        return this.edgeURL !== void 0;
      }
      constructor({ apiURL, consistency, edgeURL, fetch, region, siteID, token, uncachedEdgeURL }) {
        this.apiURL = apiURL;
        this.consistency = consistency ?? "eventual";
        this.edgeURL = edgeURL;
        this.fetch = fetch ?? globalThis.fetch;
        this.region = region;
        this.siteID = siteID;
        this.token = token;
        this.uncachedEdgeURL = uncachedEdgeURL;
        if (!this.fetch) {
          throw new Error(
            "Netlify Blobs could not find a `fetch` client in the global scope. You can either update your runtime to a version that includes `fetch` (like Node.js 18.0.0 or above), or you can supply your own implementation using the `fetch` property."
          );
        }
      }
      async getFinalRequest({
        consistency: opConsistency,
        key,
        metadata,
        method,
        parameters = {},
        storeName
      }) {
        const encodedMetadata = encodeMetadata(metadata);
        const consistency = opConsistency ?? this.consistency;
        let urlPath = `/${this.siteID}`;
        if (storeName) {
          urlPath += `/${storeName}`;
        }
        if (key) {
          urlPath += `/${key}`;
        }
        if (this.edgeURL) {
          if (consistency === "strong" && !this.uncachedEdgeURL) {
            throw new BlobsConsistencyError();
          }
          const headers = {
            authorization: `Bearer ${this.token}`
          };
          if (encodedMetadata) {
            headers[METADATA_HEADER_INTERNAL] = encodedMetadata;
          }
          if (this.region) {
            urlPath = `/region:${this.region}${urlPath}`;
          }
          const url2 = new URL(urlPath, consistency === "strong" ? this.uncachedEdgeURL : this.edgeURL);
          for (const key2 in parameters) {
            url2.searchParams.set(key2, parameters[key2]);
          }
          return {
            headers,
            url: url2.toString()
          };
        }
        const apiHeaders = { authorization: `Bearer ${this.token}` };
        const url = new URL(`/api/v1/blobs${urlPath}`, this.apiURL ?? "https://api.netlify.com");
        for (const key2 in parameters) {
          url.searchParams.set(key2, parameters[key2]);
        }
        if (this.region) {
          url.searchParams.set("region", this.region);
        }
        if (storeName === void 0 || key === void 0) {
          return {
            headers: apiHeaders,
            url: url.toString()
          };
        }
        if (encodedMetadata) {
          apiHeaders[METADATA_HEADER_EXTERNAL] = encodedMetadata;
        }
        if (method === "head" || method === "delete") {
          return {
            headers: apiHeaders,
            url: url.toString()
          };
        }
        const res = await this.fetch(url.toString(), {
          headers: { ...apiHeaders, accept: SIGNED_URL_ACCEPT_HEADER },
          method
        });
        if (res.status !== 200) {
          throw await createBlobsInternalError(res, { edgeAccess: this.edgeAccess, method, storeName });
        }
        const { url: signedURL } = await res.json();
        const userHeaders = encodedMetadata ? { [METADATA_HEADER_INTERNAL]: encodedMetadata } : void 0;
        return {
          headers: userHeaders,
          url: signedURL
        };
      }
      async makeRequest({
        body,
        conditions = {},
        consistency,
        headers: extraHeaders,
        key,
        metadata,
        method,
        parameters,
        storeName
      }) {
        const { headers: baseHeaders = {}, url } = await this.getFinalRequest({
          consistency,
          key,
          metadata,
          method,
          parameters,
          storeName
        });
        const headers = {
          ...baseHeaders,
          ...extraHeaders
        };
        if (method === "put") {
          headers["cache-control"] = "max-age=0, stale-while-revalidate=60";
        }
        if ("onlyIfMatch" in conditions && conditions.onlyIfMatch) {
          headers["if-match"] = conditions.onlyIfMatch;
        } else if ("onlyIfNew" in conditions && conditions.onlyIfNew) {
          headers["if-none-match"] = "*";
        }
        const options = {
          body,
          headers,
          method
        };
        if (body instanceof ReadableStream) {
          options.duplex = "half";
        }
        const usesSignedUrl = !this.edgeURL && key !== void 0 && storeName !== void 0 && method !== "head" && method !== "delete";
        let getRetryUrl;
        if (usesSignedUrl) {
          getRetryUrl = async () => {
            const finalRequest = await this.getFinalRequest({ consistency, key, metadata, method, parameters, storeName });
            return finalRequest.url;
          };
        }
        return fetchAndRetry(this.fetch, url, options, void 0, getRetryUrl);
      }
    };
    var getClientOptions = (options, contextOverride) => {
      const context = contextOverride ?? getEnvironmentContext();
      const siteID = context.siteID ?? options.siteID;
      const token = context.token ?? options.token;
      if (!siteID || !token) {
        throw new MissingBlobsEnvironmentError(["siteID", "token"]);
      }
      if (options.region !== void 0 && !isValidRegion(options.region)) {
        throw new InvalidBlobsRegionError(options.region);
      }
      const clientOptions = {
        apiURL: context.apiURL ?? options.apiURL,
        consistency: options.consistency,
        edgeURL: context.edgeURL ?? options.edgeURL,
        fetch: options.fetch,
        region: options.region,
        siteID,
        token,
        uncachedEdgeURL: context.uncachedEdgeURL ?? options.uncachedEdgeURL
      };
      return clientOptions;
    };
    var LEGACY_STORE_INTERNAL_PREFIX = "netlify-internal/legacy-namespace/";
    var STATUS_OK = 200;
    var STATUS_PRE_CONDITION_FAILED = 412;
    var STATUS_CONFLICT = 409;
    var Store = class _Store {
      constructor(options) {
        this.client = options.client;
        if ("deployID" in options) {
          _Store.validateDeployID(options.deployID);
          let name = DEPLOY_STORE_PREFIX + options.deployID;
          if (options.name) {
            name += `:${options.name}`;
          }
          this.name = name;
        } else if (options.name.startsWith(LEGACY_STORE_INTERNAL_PREFIX)) {
          const storeName = options.name.slice(LEGACY_STORE_INTERNAL_PREFIX.length);
          _Store.validateStoreName(storeName);
          this.name = storeName;
        } else {
          _Store.validateStoreName(options.name);
          this.name = SITE_STORE_PREFIX + options.name;
        }
      }
      async delete(key) {
        const res = await this.client.makeRequest({ key, method: "delete", storeName: this.name });
        await discardBody(res);
        if (![200, 204, 404].includes(res.status)) {
          throw new BlobsInternalError(res, {
            edgeAccess: this.client.edgeAccess,
            method: "delete",
            storeName: this.name
          });
        }
      }
      async deleteAll() {
        let totalDeletedBlobs = 0;
        let hasMore = true;
        while (hasMore) {
          const res = await this.client.makeRequest({ method: "delete", storeName: this.name });
          if (res.status !== 200) {
            await discardBody(res);
            throw new BlobsInternalError(res, {
              edgeAccess: this.client.edgeAccess,
              method: "delete",
              storeName: this.name
            });
          }
          const data = await res.json();
          if (typeof data.blobs_deleted !== "number") {
            throw new BlobsInternalError(res);
          }
          totalDeletedBlobs += data.blobs_deleted;
          hasMore = typeof data.has_more === "boolean" && data.has_more;
        }
        return {
          deletedBlobs: totalDeletedBlobs
        };
      }
      async get(key, options) {
        return withSpan(options?.span, "blobs.get", async (span) => {
          const { consistency, type } = options ?? {};
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.key": key,
            "blobs.type": type,
            "blobs.method": "GET",
            "blobs.consistency": consistency
          });
          const res = await this.client.makeRequest({
            consistency,
            key,
            method: "get",
            storeName: this.name
          });
          span?.setAttributes({
            "blobs.response.body.size": res.headers.get("content-length") ?? void 0,
            "blobs.response.status": res.status
          });
          if (res.status === 404) {
            await discardBody(res);
            return null;
          }
          if (res.status !== 200) {
            await discardBody(res);
            throw new BlobsInternalError(res);
          }
          if (type === void 0 || type === "text") {
            return res.text();
          }
          if (type === "arrayBuffer") {
            return res.arrayBuffer();
          }
          if (type === "blob") {
            return res.blob();
          }
          if (type === "json") {
            return res.json();
          }
          if (type === "stream") {
            return res.body;
          }
          await discardBody(res);
          throw new BlobsInternalError(res);
        });
      }
      async getMetadata(key, options = {}) {
        return withSpan(options?.span, "blobs.getMetadata", async (span) => {
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.key": key,
            "blobs.method": "HEAD",
            "blobs.consistency": options.consistency
          });
          const res = await this.client.makeRequest({
            consistency: options.consistency,
            key,
            method: "head",
            storeName: this.name
          });
          span?.setAttributes({
            "blobs.response.status": res.status
          });
          if (res.status === 404) {
            return null;
          }
          if (res.status !== 200 && res.status !== 304) {
            throw new BlobsInternalError(res);
          }
          const etag = res?.headers.get("etag") ?? void 0;
          const metadata = getMetadataFromResponse(res);
          const result = {
            etag,
            metadata
          };
          return result;
        });
      }
      async getWithMetadata(key, options) {
        return withSpan(options?.span, "blobs.getWithMetadata", async (span) => {
          const { consistency, etag: requestETag, type } = options ?? {};
          const headers = requestETag ? { "if-none-match": requestETag } : void 0;
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.key": key,
            "blobs.method": "GET",
            "blobs.consistency": options?.consistency,
            "blobs.type": type,
            "blobs.request.etag": requestETag
          });
          const res = await this.client.makeRequest({
            consistency,
            headers,
            key,
            method: "get",
            storeName: this.name
          });
          const responseETag = res?.headers.get("etag") ?? void 0;
          span?.setAttributes({
            "blobs.response.body.size": res.headers.get("content-length") ?? void 0,
            "blobs.response.etag": responseETag,
            "blobs.response.status": res.status
          });
          if (res.status === 404) {
            await discardBody(res);
            return null;
          }
          if (res.status !== 200 && res.status !== 304) {
            await discardBody(res);
            throw new BlobsInternalError(res);
          }
          const metadata = getMetadataFromResponse(res);
          const result = {
            etag: responseETag,
            metadata
          };
          if (res.status === 304 && requestETag) {
            return { data: null, ...result };
          }
          if (type === void 0 || type === "text") {
            return { data: await res.text(), ...result };
          }
          if (type === "arrayBuffer") {
            return { data: await res.arrayBuffer(), ...result };
          }
          if (type === "blob") {
            return { data: await res.blob(), ...result };
          }
          if (type === "json") {
            return { data: await res.json(), ...result };
          }
          if (type === "stream") {
            return { data: res.body, ...result };
          }
          await discardBody(res);
          throw new Error(`Invalid 'type' property: ${type}. Expected: arrayBuffer, blob, json, stream, or text.`);
        });
      }
      list(options = {}) {
        return withSpan(options.span, "blobs.list", (span) => {
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.method": "GET",
            "blobs.list.paginate": options.paginate ?? false
          });
          const iterator = this.getListIterator(options);
          if (options.paginate) {
            return iterator;
          }
          return collectIterator(iterator).then(
            (items) => items.reduce(
              (acc, item) => ({
                blobs: [...acc.blobs, ...item.blobs],
                directories: [...acc.directories, ...item.directories]
              }),
              { blobs: [], directories: [] }
            )
          );
        });
      }
      async set(key, data, options = {}) {
        return withSpan(options.span, "blobs.set", async (span) => {
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.key": key,
            "blobs.method": "PUT",
            "blobs.data.size": typeof data == "string" ? data.length : data instanceof Blob ? data.size : data.byteLength,
            "blobs.data.type": typeof data == "string" ? "string" : data instanceof Blob ? "blob" : "arrayBuffer",
            "blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
          });
          _Store.validateKey(key);
          const conditions = _Store.getConditions(options);
          const res = await this.client.makeRequest({
            conditions,
            body: data,
            key,
            metadata: options.metadata,
            method: "put",
            storeName: this.name
          });
          const etag = res.headers.get("etag") ?? "";
          span?.setAttributes({
            "blobs.response.etag": etag,
            "blobs.response.status": res.status
          });
          if (conditions) {
            if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
              await discardBody(res);
              return { modified: false };
            }
            if (res.ok) {
              await discardBody(res);
              return { etag, modified: true };
            }
            throw await createBlobsInternalError(res, {
              edgeAccess: this.client.edgeAccess,
              method: "put",
              storeName: this.name
            });
          }
          if (res.status === STATUS_OK) {
            await discardBody(res);
            return {
              etag,
              modified: true
            };
          }
          throw await createBlobsInternalError(res, {
            edgeAccess: this.client.edgeAccess,
            method: "put",
            storeName: this.name
          });
        });
      }
      async setJSON(key, data, options = {}) {
        return withSpan(options.span, "blobs.setJSON", async (span) => {
          span?.setAttributes({
            "blobs.store": this.name,
            "blobs.key": key,
            "blobs.method": "PUT",
            "blobs.data.type": "json",
            "blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
          });
          _Store.validateKey(key);
          const conditions = _Store.getConditions(options);
          const payload = JSON.stringify(data);
          const headers = {
            "content-type": "application/json"
          };
          const res = await this.client.makeRequest({
            conditions,
            body: payload,
            headers,
            key,
            metadata: options.metadata,
            method: "put",
            storeName: this.name
          });
          const etag = res.headers.get("etag") ?? "";
          span?.setAttributes({
            "blobs.response.etag": etag,
            "blobs.response.status": res.status
          });
          if (conditions) {
            if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
              await discardBody(res);
              return { modified: false };
            }
            if (res.ok) {
              await discardBody(res);
              return { etag, modified: true };
            }
            throw await createBlobsInternalError(res, {
              edgeAccess: this.client.edgeAccess,
              method: "put",
              storeName: this.name
            });
          }
          if (res.status === STATUS_OK) {
            await discardBody(res);
            return {
              etag,
              modified: true
            };
          }
          throw await createBlobsInternalError(res, {
            edgeAccess: this.client.edgeAccess,
            method: "put",
            storeName: this.name
          });
        });
      }
      static formatListResultBlob(result) {
        if (!result.key) {
          return null;
        }
        return {
          etag: result.etag,
          key: result.key
        };
      }
      static getConditions(options) {
        if ("onlyIfMatch" in options && "onlyIfNew" in options) {
          throw new Error(
            `The 'onlyIfMatch' and 'onlyIfNew' options are mutually exclusive. Using 'onlyIfMatch' will make the write succeed only if there is an entry for the key with the given content, while 'onlyIfNew' will make the write succeed only if there is no entry for the key.`
          );
        }
        if ("onlyIfMatch" in options && options.onlyIfMatch) {
          if (typeof options.onlyIfMatch !== "string") {
            throw new Error(`The 'onlyIfMatch' property expects a string representing an ETag.`);
          }
          return {
            onlyIfMatch: options.onlyIfMatch
          };
        }
        if ("onlyIfNew" in options && options.onlyIfNew) {
          if (typeof options.onlyIfNew !== "boolean") {
            throw new Error(
              `The 'onlyIfNew' property expects a boolean indicating whether the write should fail if an entry for the key already exists.`
            );
          }
          return {
            onlyIfNew: true
          };
        }
      }
      static validateKey(key) {
        if (key === "") {
          throw new Error("Blob key must not be empty.");
        }
        if (key.startsWith("/") || key.startsWith("%2F")) {
          throw new Error("Blob key must not start with forward slash (/).");
        }
        if (new TextEncoder().encode(key).length > 600) {
          throw new Error(
            "Blob key must be a sequence of Unicode characters whose UTF-8 encoding is at most 600 bytes long."
          );
        }
      }
      static validateDeployID(deployID) {
        if (!/^\w{1,24}$/.test(deployID)) {
          throw new Error(`'${deployID}' is not a valid Netlify deploy ID.`);
        }
      }
      static validateStoreName(name) {
        if (name.includes("/") || name.includes("%2F")) {
          throw new Error("Store name must not contain forward slashes (/).");
        }
        if (new TextEncoder().encode(name).length > 64) {
          throw new Error(
            "Store name must be a sequence of Unicode characters whose UTF-8 encoding is at most 64 bytes long."
          );
        }
      }
      getListIterator(options) {
        const { client, name: storeName } = this;
        const parameters = {};
        if (options?.prefix) {
          parameters.prefix = options.prefix;
        }
        if (options?.directories) {
          parameters.directories = "true";
        }
        return {
          [Symbol.asyncIterator]() {
            let currentCursor = null;
            let done = false;
            return {
              async next() {
                return withSpan(options?.span, "blobs.list.next", async (span) => {
                  span?.setAttributes({
                    "blobs.store": storeName,
                    "blobs.method": "GET",
                    "blobs.list.paginate": options?.paginate ?? false,
                    "blobs.list.done": done,
                    "blobs.list.cursor": currentCursor ?? void 0
                  });
                  if (done) {
                    return { done: true, value: void 0 };
                  }
                  const nextParameters = { ...parameters };
                  if (currentCursor !== null) {
                    nextParameters.cursor = currentCursor;
                  }
                  const res = await client.makeRequest({
                    method: "get",
                    parameters: nextParameters,
                    storeName
                  });
                  span?.setAttributes({
                    "blobs.response.status": res.status
                  });
                  let blobs = [];
                  let directories = [];
                  if (![200, 204, 404].includes(res.status)) {
                    await discardBody(res);
                    throw new BlobsInternalError(res);
                  }
                  if (res.status === 404) {
                    await discardBody(res);
                    done = true;
                  } else {
                    const page = await res.json();
                    if (page.next_cursor) {
                      currentCursor = page.next_cursor;
                    } else {
                      done = true;
                    }
                    blobs = (page.blobs ?? []).map(_Store.formatListResultBlob).filter(Boolean);
                    directories = page.directories ?? [];
                  }
                  return {
                    done: false,
                    value: {
                      blobs,
                      directories
                    }
                  };
                });
              }
            };
          }
        };
      }
    };
    var getDeployStoreRegion = (clientOptions, context) => {
      if (clientOptions.region) {
        return clientOptions.region;
      }
      if (clientOptions.edgeURL || clientOptions.uncachedEdgeURL) {
        if (!context.primaryRegion) {
          throw new Error(
            "When accessing a deploy store, the Netlify Blobs client needs to be configured with a region, and one was not found in the environment. To manually set the region, set the `region` property in the store options. If you are using the Netlify CLI, you may have an outdated version; run `npm install -g netlify-cli@latest` to update and try again."
          );
        }
        return context.primaryRegion;
      }
      return REGION_AUTO;
    };
    var getDeployStore = (input = {}, options) => {
      const context = getEnvironmentContext();
      const mergedOptions = typeof input === "string" ? { ...options, name: input } : input;
      const deployID = mergedOptions.deployID ?? context.deployID;
      if (!deployID) {
        throw new MissingBlobsEnvironmentError(["deployID"]);
      }
      const clientOptions = getClientOptions(mergedOptions, context);
      clientOptions.region = getDeployStoreRegion(clientOptions, context);
      const client = new Client(clientOptions);
      return new Store({ client, deployID, name: mergedOptions.name });
    };
    var getStore = (input, options) => {
      if (typeof input === "string") {
        const contextOverride = options?.siteID && options?.token ? { siteID: options?.siteID, token: options?.token } : void 0;
        const clientOptions = getClientOptions(options ?? {}, contextOverride);
        const client = new Client(clientOptions);
        return new Store({ client, name: input });
      }
      if (typeof input?.name === "string") {
        const { name } = input;
        const contextOverride = input?.siteID && input?.token ? { siteID: input?.siteID, token: input?.token } : void 0;
        const clientOptions = getClientOptions(input, contextOverride);
        if (!name) {
          throw new MissingBlobsEnvironmentError(["name"]);
        }
        const client = new Client(clientOptions);
        return new Store({ client, name });
      }
      if (typeof input?.deployID === "string") {
        const context = getEnvironmentContext();
        const clientOptions = getClientOptions(input, context);
        const { deployID } = input;
        if (!deployID) {
          throw new MissingBlobsEnvironmentError(["deployID"]);
        }
        clientOptions.region = getDeployStoreRegion(clientOptions, context);
        const client = new Client(clientOptions);
        return new Store({ client, deployID });
      }
      throw new Error(
        "The `getStore` method requires the name of the store as a string or as the `name` property of an options object"
      );
    };
    function listStores(options = {}) {
      const context = getEnvironmentContext();
      const clientOptions = getClientOptions(options, context);
      const client = new Client(clientOptions);
      const iterator = getListIterator(client, SITE_STORE_PREFIX);
      if (options.paginate) {
        return iterator;
      }
      return collectIterator(iterator).then((results) => ({ stores: results.flatMap((page) => page.stores) }));
    }
    var formatListStoreResponse = (stores) => stores.filter((store) => !store.startsWith(DEPLOY_STORE_PREFIX)).map((store) => store.startsWith(SITE_STORE_PREFIX) ? store.slice(SITE_STORE_PREFIX.length) : store);
    var getListIterator = (client, prefix) => {
      const parameters = {
        prefix
      };
      return {
        [Symbol.asyncIterator]() {
          let currentCursor = null;
          let done = false;
          return {
            async next() {
              if (done) {
                return { done: true, value: void 0 };
              }
              const nextParameters = { ...parameters };
              if (currentCursor !== null) {
                nextParameters.cursor = currentCursor;
              }
              const res = await client.makeRequest({
                method: "get",
                parameters: nextParameters
              });
              if (res.status === 404) {
                await discardBody(res);
                return { done: true, value: void 0 };
              }
              const page = await res.json();
              if (page.next_cursor) {
                currentCursor = page.next_cursor;
              } else {
                done = true;
              }
              return {
                done: false,
                value: {
                  ...page,
                  stores: formatListStoreResponse(page.stores)
                }
              };
            }
          };
        }
      };
    };
  }
});

// engine.js
var require_engine = __commonJS({
  "engine.js"(exports, module) {
    (function(root, factory) {
      if (typeof module === "object" && module.exports) module.exports = factory();
      else root.NewYearDS = factory();
    })(typeof globalThis !== "undefined" ? globalThis : exports, function() {
      "use strict";
      const TOP_K = 10;
      const LRU_CAPACITY = 6;
      const MAX_MESSAGE_LEN = 120;
      const MAX_REPLY_LEN = 100;
      const MAX_NICKNAME_LEN = 16;
      const TAGS = [
        { name: "\u5B66\u4E1A\u8FDB\u6B65", emoji: "\u{1F4DA}", color: "#3f6fb5", soft: "#edf3fb" },
        { name: "\u8003\u7814\u4E0A\u5CB8", emoji: "\u{1F393}", color: "#7a5bc7", soft: "#f2edfb" },
        { name: "\u5E73\u5B89\u559C\u4E50", emoji: "\u{1F34A}", color: "#d9792b", soft: "#fdf1e4" },
        { name: "\u4E07\u4E8B\u80DC\u610F", emoji: "\u2728", color: "#c8443c", soft: "#fbeae7" },
        { name: "\u53CB\u8C0A\u957F\u5B58", emoji: "\u{1F91D}", color: "#3f8f6a", soft: "#e9f5ef" },
        { name: "\u8EAB\u4F53\u5065\u5EB7", emoji: "\u{1F33F}", color: "#2f8f8a", soft: "#e6f5f4" }
      ];
      const TAG_NAMES = TAGS.map((t) => t.name);
      const SENSITIVE_WORDS = [
        "\u4F5C\u5F0A",
        "\u4EE3\u8003",
        "\u4EE3\u5199",
        "\u8D4C\u535A",
        "\u6BD2\u54C1",
        "\u8272\u60C5",
        "\u66B4\u529B",
        "\u8BC8\u9A97",
        "\u5237\u5355",
        "\u7F51\u8D37",
        "\u88F8\u804A",
        "\u50BB\u903C",
        "\u64CD\u4F60",
        "\u6EDA\u86CB"
      ];
      const KEYWORDS = [
        "\u65B0\u5E74\u5FEB\u4E50",
        "\u5143\u65E6\u5FEB\u4E50",
        "2027",
        "\u65B0\u5E74",
        "\u795D\u798F",
        "\u613F\u671B",
        "\u70DF\u82B1",
        "\u8DE8\u5E74",
        "\u7EA2\u5305",
        "\u5BD2\u5047",
        "\u56DE\u5BB6",
        "\u56E2\u5706",
        "\u5B66\u4E1A\u8FDB\u6B65",
        "\u8003\u7814\u4E0A\u5CB8",
        "\u4E0A\u5CB8",
        "\u4E00\u6218\u6210\u7855",
        "\u5E73\u5B89\u559C\u4E50",
        "\u4E07\u4E8B\u80DC\u610F",
        "\u53CB\u8C0A\u957F\u5B58",
        "\u8EAB\u4F53\u5065\u5EB7",
        "\u671F\u672B",
        "\u4E0D\u6302\u79D1",
        "\u8003\u8BD5\u987A\u5229",
        "\u6EE1\u7EE9",
        "\u8BBA\u6587",
        "\u7B54\u8FA9",
        "\u5B9E\u9A8C",
        "\u5B9E\u4E60",
        "offer",
        "\u7F16\u7A0B",
        "\u6570\u636E\u7ED3\u6784",
        "\u6749\u8FBE",
        "\u91D1\u6D77",
        "\u56FE\u4E66\u9986",
        "\u98DF\u5802",
        "\u5BBF\u820D",
        "\u8FD0\u52A8\u573A",
        "\u670B\u53CB",
        "\u5BB6\u4EBA",
        "\u65C5\u884C",
        "\u6BD5\u4E1A",
        "\u52A0\u6CB9",
        "\u66B4\u5BCC",
        "\u8131\u5355",
        "\u5065\u5EB7"
      ];
      function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
      }
      function charLen(s) {
        return Array.from(String(s)).length;
      }
      function nowISO() {
        return (/* @__PURE__ */ new Date()).toISOString();
      }
      function normalizeSensitiveText(text) {
        return String(text || "").toLowerCase().replace(/[\s\u3000]+/g, "");
      }
      function hotScoreOf(msg) {
        const likes = msg.likes != null ? msg.likes : 0;
        const replies = msg.replyCount != null ? msg.replyCount : 0;
        return likes * 2 + replies * 3 + 1;
      }
      const AVATAR_EMOJIS = [
        "\u{1F98A}",
        "\u{1F431}",
        "\u{1F43C}",
        "\u{1F430}",
        "\u{1F438}",
        "\u{1F984}",
        "\u{1F42F}",
        "\u{1F428}",
        "\u{1F427}",
        "\u{1F439}",
        "\u{1F989}",
        "\u{1F419}",
        "\u{1F338}",
        "\u2B50",
        "\u{1F34A}",
        "\u{1F393}",
        "\u{1F9E7}",
        "\u{1F3EE}",
        "\u{1F389}",
        "\u2744\uFE0F",
        "\u{1F319}",
        "\u{1F340}",
        "\u{1F388}",
        "\u{1F9F8}",
        "\u{1F433}",
        "\u{1F351}",
        "\u{1F33B}",
        "\u{1F38B}"
      ];
      const AVATAR_THEMES = [
        { id: "sunset", from: "#ffb36b", to: "#d94b3b" },
        { id: "jade", from: "#6cc5a5", to: "#2a7d6a" },
        { id: "ink", from: "#5b6c8f", to: "#2f3e5c" },
        { id: "plum", from: "#d98bb5", to: "#8a3e6e" },
        { id: "gold", from: "#f6d38c", to: "#c58a2e" },
        { id: "sky", from: "#9bc9f5", to: "#4d7fc4" },
        { id: "forest", from: "#a7cf8b", to: "#4c8a4a" },
        { id: "peach", from: "#ffc3a0", to: "#e66d6d" }
      ];
      const AVATAR_THEME_IDS = AVATAR_THEMES.map((t) => t.id);
      const ANON_AVATAR = { type: "emoji", value: "\u{1F3AD}", theme: "ink" };
      const CARD_TEMPLATES = [
        { id: "red-gold", name: "\u7EA2\u91D1\u8D3A\u5C81", desc: "\u6731\u7EA2\u6D12\u91D1\uFF0C\u7206\u7AF9\u58F0\u91CC\u8F9E\u65E7\u5C81" },
        { id: "ink-plum", name: "\u6C34\u58A8\u6885\u9999", desc: "\u6DE1\u58A8\u758F\u6885\uFF0C\u4E00\u7EB8\u6E05\u96C5\u5BC4\u65B0\u5C81" },
        { id: "night-firework", name: "\u661F\u591C\u70DF\u82B1", desc: "\u6DF1\u84DD\u591C\u5E55\uFF0C\u70DF\u82B1\u4E0E\u661F\u5B50\u540C\u8D3A" },
        { id: "jade-bamboo", name: "\u9752\u7AF9\u5E73\u5B89", desc: "\u9752\u7AF9\u6447\u66F3\uFF0C\u613F\u5C81\u5C81\u5E73\u5B89\u987A\u9042" },
        { id: "peach-blossom", name: "\u6843\u7B26\u6625\u98CE", desc: "\u6843\u7B26\u6362\u65B0\uFF0C\u6625\u98CE\u9001\u6696\u5165\u5C60\u82CF" },
        { id: "cream-letter", name: "\u7D20\u7B3A\u5FC3\u613F", desc: "\u7C73\u767D\u4FE1\u7B3A\uFF0C\u628A\u5FC3\u613F\u8F7B\u8F7B\u5199\u4E0B" }
      ];
      const CARD_IDS = CARD_TEMPLATES.map((c) => c.id);
      const STYLES = ["plain", "card", "draw"];
      const MAX_AVATAR_BYTES = 160 * 1024;
      const MAX_DRAWING_BYTES = 700 * 1024;
      const DATA_IMAGE_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
      function isDataImage(v, maxLen) {
        if (typeof v !== "string" || !DATA_IMAGE_RE.test(v)) return false;
        if (maxLen != null && v.length > maxLen) return false;
        return true;
      }
      function normalizeAvatar(av) {
        if (!av || typeof av !== "object" || Array.isArray(av)) return null;
        if (av.type === "emoji") {
          if (!AVATAR_EMOJIS.includes(av.value) || !AVATAR_THEME_IDS.includes(av.theme)) return null;
          return { type: "emoji", value: av.value, theme: av.theme };
        }
        if (av.type === "image" || av.type === "draw") {
          if (!isDataImage(av.value, MAX_AVATAR_BYTES)) return null;
          return { type: av.type, value: av.value };
        }
        return null;
      }
      function autoAvatar(seed) {
        const s = String(seed == null ? "" : seed);
        let h = 2166136261 >>> 0;
        for (let i = 0; i < s.length; i++) {
          h ^= s.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        h = h >>> 0;
        return {
          type: "emoji",
          value: AVATAR_EMOJIS[h % AVATAR_EMOJIS.length],
          theme: AVATAR_THEMES[(h >>> 8) % AVATAR_THEMES.length].id
        };
      }
      function normalizeStyleFields(style, cardId, drawing) {
        const st = style == null || style === "" ? "plain" : style;
        if (st === "card" && CARD_IDS.includes(cardId)) return { style: "card", cardId, drawing: null };
        if (st === "draw" && isDataImage(drawing, MAX_DRAWING_BYTES)) return { style: "draw", cardId: null, drawing };
        return { style: "plain", cardId: null, drawing: null };
      }
      function hasOwn(obj, key) {
        return Object.prototype.hasOwnProperty.call(obj, key);
      }
      function setOwn(obj, key, value) {
        if (key === "__proto__") {
          Object.defineProperty(obj, key, { value, enumerable: true, writable: true, configurable: true });
        } else {
          obj[key] = value;
        }
      }
      function profileAvatar(profiles, clientId) {
        if (!profiles || clientId == null || !hasOwn(profiles, clientId)) return null;
        return normalizeAvatar(profiles[clientId]);
      }
      class Trie {
        constructor() {
          this.root = { children: /* @__PURE__ */ new Map(), word: null };
          this.nodeCount = 1;
          this.wordCount = 0;
        }
        insert(word) {
          if (word === null || word === void 0) return false;
          const original = String(word);
          if (!original) return false;
          let node = this.root;
          for (const ch of original) {
            const key = ch.toLowerCase();
            if (!node.children.has(key)) {
              node.children.set(key, { children: /* @__PURE__ */ new Map(), word: null });
              this.nodeCount++;
            }
            node = node.children.get(key);
          }
          if (node.word === null) {
            node.word = original;
            this.wordCount++;
            return true;
          }
          return false;
        }
        /* 返回命中的敏感词（去重，按首次出现顺序） */
        match(text) {
          const s = normalizeSensitiveText(text);
          const hits = [];
          const seen = /* @__PURE__ */ new Set();
          for (let i = 0; i < s.length; i++) {
            let node = this.root;
            for (let j = i; j < s.length; j++) {
              node = node.children.get(s[j]);
              if (!node) break;
              if (node.word !== null && !seen.has(node.word)) {
                seen.add(node.word);
                hits.push({ word: node.word, start: i, end: j + 1 });
              }
            }
          }
          return hits;
        }
        /* 前缀联想：返回以 prefix 开头的词（DFS 先序遍历） */
        suggest(prefix, limit) {
          const lim = limit || 8;
          const s = String(prefix || "").toLowerCase();
          if (!s) return [];
          let node = this.root;
          for (const ch of s) {
            node = node.children.get(ch);
            if (!node) return [];
          }
          const out = [];
          const childrenOf = (n) => Array.from(n.children.entries()).sort((a, b) => a[0].localeCompare(b[0]));
          const dfs = (n) => {
            if (out.length >= lim) return;
            if (n.word !== null) out.push(n.word);
            for (const [, child] of childrenOf(n)) {
              if (out.length >= lim) break;
              dfs(child);
            }
          };
          dfs(node);
          return out;
        }
        stats() {
          return { words: this.wordCount, nodes: this.nodeCount, rootChildren: this.root.children.size };
        }
      }
      class MinHeap {
        constructor(compare) {
          this.items = [];
          this.compare = compare;
          this.comparisons = 0;
        }
        size() {
          return this.items.length;
        }
        peek() {
          return this.items[0];
        }
        push(item) {
          this.items.push(item);
          this._siftUp(this.items.length - 1);
        }
        pop() {
          if (!this.items.length) return void 0;
          const top = this.items[0];
          const last = this.items.pop();
          if (this.items.length) {
            this.items[0] = last;
            this._siftDown(0);
          }
          return top;
        }
        _siftUp(i) {
          while (i > 0) {
            const p = i - 1 >> 1;
            this.comparisons++;
            if (this.compare(this.items[i], this.items[p]) < 0) {
              const tmp = this.items[i];
              this.items[i] = this.items[p];
              this.items[p] = tmp;
              i = p;
            } else break;
          }
        }
        _siftDown(i) {
          const n = this.items.length;
          for (; ; ) {
            let smallest = i;
            const l = 2 * i + 1, r = 2 * i + 2;
            if (l < n) {
              this.comparisons++;
              if (this.compare(this.items[l], this.items[smallest]) < 0) smallest = l;
            }
            if (r < n) {
              this.comparisons++;
              if (this.compare(this.items[r], this.items[smallest]) < 0) smallest = r;
            }
            if (smallest === i) break;
            const tmp = this.items[i];
            this.items[i] = this.items[smallest];
            this.items[smallest] = tmp;
            i = smallest;
          }
        }
      }
      function computeTopK(messages, k) {
        const K = k || TOP_K;
        const heap = new MinHeap((a, b) => a.score - b.score || Date.parse(a.createdAt) - Date.parse(b.createdAt) || a.id - b.id);
        for (const m of messages) {
          heap.push({
            id: m.id,
            score: hotScoreOf(m),
            likes: m.likes != null ? m.likes : 0,
            replies: m.replyCount != null ? m.replyCount : 0,
            createdAt: m.createdAt,
            content: m.content,
            nickname: m.nickname,
            tag: m.tag
          });
          if (heap.size() > K) heap.pop();
        }
        const heapArray = heap.items.map((x) => ({ id: x.id, score: x.score }));
        const top = heap.items.slice().sort((a, b) => b.score - a.score || Date.parse(b.createdAt) - Date.parse(a.createdAt) || b.id - a.id);
        return { top, heapArray, comparisons: heap.comparisons };
      }
      class LRUCache {
        constructor(capacity) {
          this.capacity = capacity;
          this.map = /* @__PURE__ */ new Map();
          this.head = { prev: null, next: null, key: null };
          this.tail = { prev: null, next: null, key: null };
          this.head.next = this.tail;
          this.tail.prev = this.head;
          this.hits = 0;
          this.misses = 0;
          this.evictions = 0;
        }
        _remove(node) {
          node.prev.next = node.next;
          node.next.prev = node.prev;
        }
        _addFront(node) {
          node.next = this.head.next;
          node.prev = this.head;
          this.head.next.prev = node;
          this.head.next = node;
        }
        get(key) {
          const node = this.map.get(key);
          if (!node) {
            this.misses++;
            return void 0;
          }
          this.hits++;
          this._remove(node);
          this._addFront(node);
          return node.value;
        }
        put(key, value) {
          let node = this.map.get(key);
          if (node) {
            node.value = value;
            this._remove(node);
            this._addFront(node);
            return { evicted: null };
          }
          node = { key, value, prev: null, next: null };
          this.map.set(key, node);
          this._addFront(node);
          let evicted = null;
          if (this.map.size > this.capacity) {
            const victim = this.tail.prev;
            this._remove(victim);
            this.map.delete(victim.key);
            this.evictions++;
            evicted = victim.key;
          }
          return { evicted };
        }
        has(key) {
          return this.map.has(key);
        }
        keys() {
          const out = [];
          let n = this.head.next;
          while (n !== this.tail) {
            out.push(n.key);
            n = n.next;
          }
          return out;
        }
        stats() {
          const total = this.hits + this.misses;
          return {
            capacity: this.capacity,
            size: this.map.size,
            hits: this.hits,
            misses: this.misses,
            evictions: this.evictions,
            hitRate: total ? Math.round(this.hits / total * 100) : 0,
            order: this.keys()
          };
        }
      }
      class Queue {
        constructor() {
          this.items = [];
        }
        get length() {
          return this.items.length;
        }
        enqueue(x) {
          this.items.push(x);
          return this.length;
        }
        dequeue() {
          return this.items.shift();
        }
        peek() {
          return this.items[0];
        }
        removeById(id) {
          const i = this.items.findIndex((x) => (x && typeof x === "object" ? x.id : x) === id);
          if (i < 0) return null;
          return this.items.splice(i, 1)[0];
        }
        toArray() {
          return this.items.slice();
        }
      }
      class Stack {
        constructor() {
          this.items = [];
        }
        get length() {
          return this.items.length;
        }
        push(x) {
          this.items.push(x);
          return this.length;
        }
        pop() {
          return this.items.pop();
        }
        peek() {
          return this.items[this.items.length - 1];
        }
        toArray() {
          return this.items.slice();
        }
        clear() {
          this.items = [];
        }
      }
      function buildReplyForest(replies, clientId) {
        const byParent = /* @__PURE__ */ new Map();
        const allIds = /* @__PURE__ */ new Set();
        for (const r of replies) allIds.add(r.id);
        for (const r of replies) {
          const key = r.parentReplyId != null && allIds.has(r.parentReplyId) ? r.parentReplyId : 0;
          if (!byParent.has(key)) byParent.set(key, []);
          byParent.get(key).push(r);
        }
        const sortByTime = (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt) || a.id - b.id;
        const makeNode = (r, depth) => {
          const children = (byParent.get(r.id) || []).slice().sort(sortByTime).map((c) => makeNode(c, depth + 1));
          let count = 1, maxDepth = depth;
          for (const c of children) {
            count += c._subtreeCount;
            if (c._maxDepth > maxDepth) maxDepth = c._maxDepth;
          }
          const avatar = r.anonymous ? clone(ANON_AVATAR) : normalizeAvatar(r.avatar) || autoAvatar((r.nickname || "\u6749\u8FBE\u540C\u5B66") + ":" + r.id);
          return {
            id: r.id,
            messageId: r.messageId,
            parentReplyId: r.parentReplyId == null ? null : r.parentReplyId,
            nickname: r.nickname,
            anonymous: !!r.anonymous,
            content: r.content,
            createdAt: r.createdAt,
            avatar,
            mine: clientId ? r.clientId === clientId : false,
            depth,
            subtreeCount: count,
            children,
            _subtreeCount: count,
            _maxDepth: maxDepth
          };
        };
        const roots = (byParent.get(0) || []).slice().sort(sortByTime).map((r) => makeNode(r, 1));
        const strip = (node) => {
          const out = { ...node };
          delete out._subtreeCount;
          delete out._maxDepth;
          out.children = node.children.map(strip);
          return out;
        };
        return { roots: roots.map(strip), count: replies.length, maxDepth: roots.reduce((m, r) => Math.max(m, r._maxDepth), 0) };
      }
      class Engine {
        constructor(seed, opts) {
          opts = opts || {};
          this.seed = clone(seed);
          this.persist = typeof opts.persist === "function" ? opts.persist : null;
          this.data = this._normalize(opts.data && opts.data.messages ? opts.data : seed);
          this.version = 1;
          this.ops = [];
          this.clientLRU = /* @__PURE__ */ new Map();
          this.clientUndo = /* @__PURE__ */ new Map();
          this.sensitiveTrie = new Trie();
          this.keywordTrie = new Trie();
          for (const w of SENSITIVE_WORDS) this.sensitiveTrie.insert(w);
          for (const w of KEYWORDS) this.keywordTrie.insert(w);
          this._rebuildRuntime();
          this._initLogs();
        }
        _normalize(raw) {
          const r = raw || {};
          const profiles = {};
          if (r.profiles && typeof r.profiles === "object" && !Array.isArray(r.profiles)) {
            for (const key of Object.keys(r.profiles)) {
              const av = normalizeAvatar(r.profiles[key]);
              if (av && String(key)) setOwn(profiles, String(key), av);
            }
          }
          const messages = (r.messages || []).map((m) => {
            const id = Number(m.id);
            const nickname = m.nickname || "\u6749\u8FBE\u540C\u5B66";
            const anonymous = !!m.anonymous;
            const clientId = m.clientId || "seed-owner-" + m.id;
            const avatar = anonymous ? ANON_AVATAR : normalizeAvatar(m.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ":" + id);
            return {
              id,
              nickname,
              anonymous,
              tag: m.tag || TAG_NAMES[0],
              content: m.content || "",
              createdAt: m.createdAt || nowISO(),
              clientId,
              likes: Array.isArray(m.likes) ? m.likes.slice() : [],
              ...normalizeStyleFields(m.style, m.cardId, m.drawing),
              avatar: clone(avatar)
            };
          });
          const replies = (r.replies || []).map((x) => {
            const id = Number(x.id);
            const nickname = x.nickname || "\u6749\u8FBE\u540C\u5B66";
            const anonymous = !!x.anonymous;
            const clientId = x.clientId || "seed-replier-" + x.id;
            const avatar = anonymous ? ANON_AVATAR : normalizeAvatar(x.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ":" + id);
            return {
              id,
              messageId: Number(x.messageId),
              parentReplyId: x.parentReplyId == null ? null : Number(x.parentReplyId),
              nickname,
              anonymous,
              content: x.content || "",
              createdAt: x.createdAt || nowISO(),
              clientId,
              avatar: clone(avatar)
            };
          });
          const pending = (r.pending || []).filter((p) => p && typeof p === "object").map((p) => {
            const id = Number(p.id);
            const nickname = p.nickname || "\u6749\u8FBE\u540C\u5B66";
            const anonymous = !!p.anonymous;
            const clientId = p.clientId || "legacy-pending-" + id;
            const avatar = anonymous ? ANON_AVATAR : normalizeAvatar(p.avatar) || profileAvatar(profiles, clientId) || autoAvatar(nickname + ":" + id);
            return {
              id,
              nickname,
              anonymous,
              tag: p.tag || TAG_NAMES[0],
              content: p.content || "",
              createdAt: p.createdAt || nowISO(),
              clientId,
              matched: Array.isArray(p.matched) ? p.matched.slice() : [],
              ...normalizeStyleFields(p.style, p.cardId, p.drawing),
              avatar: clone(avatar)
            };
          });
          let maxM = 0, maxR = 0, maxP = 0;
          for (const m of messages) maxM = Math.max(maxM, m.id);
          for (const x of replies) maxR = Math.max(maxR, x.id);
          for (const p of pending) maxP = Math.max(maxP, Number(p.id) || 0);
          return {
            messages,
            replies,
            pending,
            profiles,
            nextMsgId: Number(r.nextMsgId) > maxM ? Number(r.nextMsgId) : maxM + 1,
            nextReplyId: Number(r.nextReplyId) > maxR ? Number(r.nextReplyId) : maxR + 1,
            nextPendingId: Number(r.nextPendingId) > maxP ? Number(r.nextPendingId) : maxP + 1
          };
        }
        _rebuildRuntime() {
          if (!this.data.profiles) this.data.profiles = {};
          this.idIndex = /* @__PURE__ */ new Map();
          this.likeSets = /* @__PURE__ */ new Map();
          for (const m of this.data.messages) {
            this.idIndex.set(m.id, m);
            this.likeSets.set(m.id, new Set(Array.isArray(m.likes) ? m.likes : []));
          }
          this.queue = new Queue();
          for (const p of this.data.pending) this.queue.enqueue(p);
        }
        _syncPending() {
          this.data.pending = this.queue.toArray();
        }
        _getLRU(clientId) {
          const cid = clientId || "guest";
          if (!this.clientLRU.has(cid)) this.clientLRU.set(cid, new LRUCache(LRU_CAPACITY));
          return this.clientLRU.get(cid);
        }
        _getUndo(clientId) {
          const cid = clientId || "guest";
          if (!this.clientUndo.has(cid)) this.clientUndo.set(cid, new Stack());
          return this.clientUndo.get(cid);
        }
        _log(type, text) {
          this.ops.push({ t: nowISO(), type, text });
          if (this.ops.length > 80) this.ops.shift();
        }
        _initLogs() {
          const st = this._computeTopK();
          this._log("trie", `Trie \u5EFA\u6811\uFF1A\u654F\u611F\u8BCD ${this.sensitiveTrie.wordCount} \u4E2A / \u8282\u70B9 ${this.sensitiveTrie.nodeCount} \u4E2A`);
          this._log("trie", `\u5173\u952E\u8BCD Trie\uFF1A${this.keywordTrie.wordCount} \u4E2A\u8BCD / \u8282\u70B9 ${this.keywordTrie.nodeCount} \u4E2A`);
          this._log("tree", `\u56DE\u590D\u6811\u6784\u5EFA\uFF1A${this.data.messages.length} \u4E2A\u6839\u8282\u70B9\u3001${this.data.replies.length} \u6761\u56DE\u590D`);
          this._log("heap", `\u5C0F\u9876\u5806\u6784\u5EFA Top-${TOP_K}\uFF1A${this.data.messages.length} \u6761\u7559\u8A00\uFF0C\u6BD4\u8F83 ${st.comparisons} \u6B21`);
          this._log("hash", `\u54C8\u5E0C\u7D22\u5F15\uFF1A${this.idIndex.size} \u6761\u7559\u8A00\u3001${Array.from(this.likeSets.values()).reduce((s, x) => s + x.size, 0)} \u4E2A\u70B9\u8D5E\u8BB0\u5F55`);
          this._log("lru", `LRU \u7F13\u5B58\u5C31\u7EEA\uFF1A\u5BB9\u91CF ${LRU_CAPACITY}\uFF0C\u6309\u6D4F\u89C8\u5668\u72EC\u7ACB\u8BA1\u6570`);
        }
        _save() {
          if (this.persist) this.persist(this.exportData());
          this.version++;
        }
        exportData() {
          const messages = this.data.messages.map((m) => {
            const out = clone(m);
            out.likes = Array.from(this.likeSets.get(m.id) || []);
            return out;
          });
          return {
            messages,
            replies: this.data.replies.map((r) => clone(r)),
            pending: this.queue.toArray().map((p) => clone(p)),
            profiles: clone(this.data.profiles || {}),
            nextMsgId: this.data.nextMsgId,
            nextReplyId: this.data.nextReplyId,
            nextPendingId: this.data.nextPendingId
          };
        }
        _buildMessages(clientId) {
          const byMsg = /* @__PURE__ */ new Map();
          for (const r of this.data.replies) {
            if (!byMsg.has(r.messageId)) byMsg.set(r.messageId, []);
            byMsg.get(r.messageId).push(r);
          }
          const out = [];
          let totalMaxDepth = 0;
          for (const m of this.data.messages) {
            const forest = buildReplyForest(byMsg.get(m.id) || [], clientId);
            if (forest.maxDepth > totalMaxDepth) totalMaxDepth = forest.maxDepth;
            const likeSet = this.likeSets.get(m.id) || /* @__PURE__ */ new Set();
            out.push({
              id: m.id,
              nickname: m.nickname,
              anonymous: !!m.anonymous,
              tag: m.tag,
              content: m.content,
              createdAt: m.createdAt,
              style: m.style,
              cardId: m.cardId,
              drawing: m.drawing,
              avatar: m.avatar ? clone(m.avatar) : m.anonymous ? clone(ANON_AVATAR) : autoAvatar(m.nickname + ":" + m.id),
              likes: likeSet.size,
              likedByMe: clientId ? likeSet.has(clientId) : false,
              mine: clientId ? m.clientId === clientId : false,
              replyCount: forest.count,
              maxDepth: forest.maxDepth,
              hotScore: hotScoreOf({ likes: likeSet.size, replyCount: forest.count }),
              replies: forest.roots
            });
          }
          return { messages: out, totalMaxDepth };
        }
        _computeTopK() {
          const enriched = this.data.messages.map((m) => ({
            id: m.id,
            likes: (this.likeSets.get(m.id) || /* @__PURE__ */ new Set()).size,
            replyCount: this.data.replies.filter((r) => r.messageId === m.id).length,
            createdAt: m.createdAt,
            content: m.content,
            nickname: m.nickname,
            tag: m.tag
          }));
          return computeTopK(enriched, TOP_K);
        }
        /* ---------- 对外查询 ---------- */
        check(text) {
          const matched = this.sensitiveTrie.match(text).map((h) => h.word);
          return { safe: matched.length === 0, matched, words: this.sensitiveTrie.wordCount, nodes: this.sensitiveTrie.nodeCount };
        }
        suggest(q) {
          return this.keywordTrie.suggest(q, 8);
        }
        getState(clientId) {
          const cid = String(clientId || "guest");
          const built = this._buildMessages(cid);
          const topInfo = computeTopK(built.messages, TOP_K);
          const top = topInfo.top.map((t, i) => ({ ...t, rank: i + 1 }));
          const lru = this._getLRU(cid);
          const lruStats = lru.stats();
          const lruItems = lruStats.order.filter((id) => this.idIndex.has(id)).map((id) => {
            const m = this.idIndex.get(id);
            return { id, nickname: m.nickname, tag: m.tag, content: m.content, createdAt: m.createdAt };
          });
          const undo = this._getUndo(cid);
          const tagCounts = {};
          for (const t of TAG_NAMES) tagCounts[t] = 0;
          for (const m of built.messages) if (tagCounts[m.tag] !== void 0) tagCounts[m.tag]++;
          let totalLikes = 0;
          for (const s of this.likeSets.values()) totalLikes += s.size;
          return {
            version: this.version,
            serverTime: Date.now(),
            title: "\u5C81\u5C81\u6709\u8A00 \xB7 2027 \u65B0\u5E74\u7559\u8A00\u5899",
            tags: TAGS,
            /* 贺卡模板与头像素材随状态下发（克隆，避免前端误改引擎常量）；不暴露 profiles */
            cards: clone(CARD_TEMPLATES),
            styles: STYLES.slice(),
            avatarEmojis: AVATAR_EMOJIS.slice(),
            avatarThemes: clone(AVATAR_THEMES),
            anonAvatar: clone(ANON_AVATAR),
            maxAvatarBytes: MAX_AVATAR_BYTES,
            maxDrawingBytes: MAX_DRAWING_BYTES,
            kTop: TOP_K,
            lruCapacity: LRU_CAPACITY,
            messages: built.messages,
            top,
            heap: { k: TOP_K, comparisons: topInfo.comparisons, array: topInfo.heapArray },
            replyTree: { count: this.data.replies.length, maxDepth: built.totalMaxDepth, roots: built.messages.length },
            lru: { ...lruStats, items: lruItems },
            undo: { depth: undo.length, ids: undo.toArray() },
            queue: { length: this.queue.length },
            hash: { messageIndex: this.idIndex.size, likeSets: this.likeSets.size, likes: totalLikes },
            trie: {
              sensitive: { words: this.sensitiveTrie.wordCount, nodes: this.sensitiveTrie.nodeCount },
              keyword: { words: this.keywordTrie.wordCount, nodes: this.keywordTrie.nodeCount }
            },
            stats: {
              messages: built.messages.length,
              replies: this.data.replies.length,
              likes: totalLikes,
              pending: this.queue.length,
              participants: new Set(this.data.messages.map((m) => m.clientId)).size,
              tagCounts
            },
            ops: this.ops.slice(-26).reverse()
          };
        }
        /* ---------- 浏览：LRU ---------- */
        viewMessage(id, clientId) {
          const numId = Number(id);
          if (!this.idIndex.has(numId)) throw new Error("\u7559\u8A00\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u64A4\u56DE");
          const lru = this._getLRU(clientId);
          const hit = lru.get(numId);
          let evicted = null;
          if (hit === void 0) {
            const res = lru.put(numId, numId);
            evicted = res.evicted;
            this._log("lru", `LRU.get(#${numId}) \u2192 \u672A\u547D\u4E2D\uFF0C\u5199\u5165\u7F13\u5B58${evicted != null ? `\uFF0C\u6DD8\u6C70 #${evicted}` : ""}`);
          } else {
            this._log("lru", `LRU.get(#${numId}) \u2192 \u547D\u4E2D\uFF0C\u79FB\u5230\u94FE\u8868\u5934\u90E8`);
          }
          this._save();
          return { ok: true, hit: hit !== void 0, evicted, lru: this._getLRU(clientId).stats() };
        }
        /* ---------- 发布留言：Trie + 队列 / 栈 + 堆 ---------- */
        postMessage(payload) {
          payload = payload || {};
          const clientId = String(payload.clientId || "guest").slice(0, 80);
          let nickname = String(payload.nickname == null ? "" : payload.nickname).trim();
          const anonymous = !!payload.anonymous;
          if (anonymous) nickname = "\u533F\u540D\u540C\u5B66";
          if (!nickname) nickname = "\u6749\u8FBE\u540C\u5B66";
          if (charLen(nickname) > MAX_NICKNAME_LEN) throw new Error(`\u6635\u79F0\u4E0D\u80FD\u8D85\u8FC7 ${MAX_NICKNAME_LEN} \u4E2A\u5B57`);
          const tag = String(payload.tag || "");
          if (!TAG_NAMES.includes(tag)) throw new Error("\u8BF7\u9009\u62E9\u4E00\u4E2A\u6709\u6548\u7684\u795D\u798F\u6807\u7B7E");
          const content = String(payload.content == null ? "" : payload.content).trim();
          if (!content) throw new Error("\u795D\u798F\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
          if (charLen(content) > MAX_MESSAGE_LEN) throw new Error(`\u795D\u798F\u5185\u5BB9\u4E0D\u80FD\u8D85\u8FC7 ${MAX_MESSAGE_LEN} \u4E2A\u5B57`);
          const style = payload.style == null || payload.style === "" ? "plain" : String(payload.style);
          if (!STYLES.includes(style)) throw new Error("\u7559\u8A00\u6837\u5F0F\u4E0D\u5408\u6CD5");
          let cardId = null, drawing = null;
          if (style === "card") {
            if (!CARD_IDS.includes(payload.cardId)) throw new Error("\u8BF7\u9009\u62E9\u4E00\u4E2A\u6709\u6548\u7684\u795D\u798F\u8D3A\u5361");
            cardId = payload.cardId;
          } else if (style === "draw") {
            if (!isDataImage(payload.drawing, MAX_DRAWING_BYTES)) throw new Error("\u624B\u7ED8\u8D3A\u5361\u56FE\u7247\u65E0\u6548\u6216\u8FC7\u5927");
            drawing = payload.drawing;
          }
          const avatar = anonymous ? clone(ANON_AVATAR) : normalizeAvatar(payload.avatar) || profileAvatar(this.data.profiles, clientId) || autoAvatar("device:" + clientId);
          const matches = this.sensitiveTrie.match(content).map((h) => h.word);
          if (matches.length) {
            const pending = {
              id: this.data.nextPendingId++,
              nickname,
              anonymous,
              tag,
              content,
              createdAt: nowISO(),
              clientId,
              matched: matches,
              style,
              cardId,
              drawing,
              avatar: clone(avatar)
            };
            const len = this.queue.enqueue(pending);
            this._syncPending();
            this._log("trie", `Trie.match \u2192 \u547D\u4E2D ${matches.length} \u4E2A\u654F\u611F\u8BCD\uFF1A${matches.join("\u3001")}`);
            this._log("queue", `Queue.enqueue(P${pending.id}) \u2192 \u8FDB\u5165\u5F85\u5BA1\u6838\u961F\u5217\uFF0C\u5F53\u524D\u961F\u957F ${len}`);
            this._save();
            return { status: "pending", pendingId: pending.id, matched: matches, queueLength: len };
          }
          const msg = {
            id: this.data.nextMsgId++,
            nickname,
            anonymous,
            tag,
            content,
            createdAt: nowISO(),
            clientId,
            likes: [],
            style,
            cardId,
            drawing,
            avatar: clone(avatar)
          };
          this.data.messages.push(msg);
          this.idIndex.set(msg.id, msg);
          this.likeSets.set(msg.id, /* @__PURE__ */ new Set());
          this._getUndo(clientId).push(msg.id);
          const topInfo = computeTopK(this._buildMessages(clientId).messages, TOP_K);
          this._log("trie", `Trie.match \u2192 \u901A\u8FC7\uFF080 \u4E2A\u654F\u611F\u8BCD\uFF09\uFF0C\u53D1\u5E03\u7559\u8A00 #${msg.id}`);
          this._log("stack", `Stack.push(#${msg.id}) \u2192 \u6211\u7684\u64A4\u56DE\u6808\u6DF1\u5EA6 ${this._getUndo(clientId).length}`);
          this._log("heap", `\u5C0F\u9876\u5806\u91CD\u7B97 Top-${TOP_K}\uFF1A\u6BD4\u8F83 ${topInfo.comparisons} \u6B21`);
          this._save();
          return {
            status: "published",
            id: msg.id,
            message: {
              id: msg.id,
              nickname,
              tag,
              content,
              createdAt: msg.createdAt,
              anonymous,
              style,
              cardId,
              drawing,
              avatar: clone(avatar)
            }
          };
        }
        /* ---------- 点赞：Hash Set 去重 ---------- */
        likeMessage(id, clientId) {
          const numId = Number(id);
          const msg = this.idIndex.get(numId);
          if (!msg) throw new Error("\u7559\u8A00\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u64A4\u56DE");
          const cid = String(clientId || "guest");
          const set = this.likeSets.get(numId);
          let liked;
          if (set.has(cid)) {
            set.delete(cid);
            liked = false;
          } else {
            set.add(cid);
            liked = true;
          }
          this._log("hash", `\u54C8\u5E0C\u96C6\u5408 likeSet(#${numId}).${liked ? "add" : "delete"} \u2192 \u5F53\u524D ${set.size} \u4EBA\u70B9\u8D5E`);
          this._log("heap", `\u5C0F\u9876\u5806 Top-${TOP_K} \u968F\u70ED\u5EA6\u53D8\u5316\u91CD\u65B0\u8BA1\u7B97`);
          this._save();
          return { ok: true, liked, likes: set.size, id: numId };
        }
        /* ---------- 回复：树 ---------- */
        addReply(payload) {
          payload = payload || {};
          const clientId = String(payload.clientId || "guest").slice(0, 80);
          const messageId = Number(payload.messageId);
          const parentReplyId = payload.parentReplyId == null || payload.parentReplyId === "" ? null : Number(payload.parentReplyId);
          const msg = this.idIndex.get(messageId);
          if (!msg) throw new Error("\u8981\u56DE\u590D\u7684\u7559\u8A00\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u64A4\u56DE");
          if (parentReplyId != null) {
            const parent = this.data.replies.find((r) => r.id === parentReplyId);
            if (!parent || parent.messageId !== messageId) throw new Error("\u8981\u56DE\u590D\u7684\u697C\u5C42\u4E0D\u5B58\u5728");
          }
          let nickname = String(payload.nickname == null ? "" : payload.nickname).trim();
          const anonymous = !!payload.anonymous;
          if (anonymous) nickname = "\u533F\u540D\u540C\u5B66";
          if (!nickname) nickname = "\u6749\u8FBE\u540C\u5B66";
          if (charLen(nickname) > MAX_NICKNAME_LEN) throw new Error(`\u6635\u79F0\u4E0D\u80FD\u8D85\u8FC7 ${MAX_NICKNAME_LEN} \u4E2A\u5B57`);
          const content = String(payload.content == null ? "" : payload.content).trim();
          if (!content) throw new Error("\u56DE\u590D\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
          if (charLen(content) > MAX_REPLY_LEN) throw new Error(`\u56DE\u590D\u5185\u5BB9\u4E0D\u80FD\u8D85\u8FC7 ${MAX_REPLY_LEN} \u4E2A\u5B57`);
          const matches = this.sensitiveTrie.match(content).map((h) => h.word);
          if (matches.length) {
            this._log("trie", `Trie.match(\u56DE\u590D) \u2192 \u547D\u4E2D\u654F\u611F\u8BCD\uFF1A${matches.join("\u3001")}\uFF0C\u5DF2\u62E6\u622A`);
            this._save();
            return { status: "blocked", matched: matches };
          }
          const nextReplyId = this.data.nextReplyId++;
          const avatar = anonymous ? clone(ANON_AVATAR) : normalizeAvatar(payload.avatar) || profileAvatar(this.data.profiles, clientId) || autoAvatar("reply:" + nickname + ":" + nextReplyId);
          const reply = {
            id: nextReplyId,
            messageId,
            parentReplyId,
            nickname,
            anonymous,
            content,
            createdAt: nowISO(),
            clientId,
            avatar: clone(avatar)
          };
          this.data.replies.push(reply);
          this._log("trie", `Trie.match(\u56DE\u590D) \u2192 \u901A\u8FC7\uFF0C\u56DE\u590D #${reply.id} \u53D1\u8868\u6210\u529F`);
          this._log("tree", `\u56DE\u590D\u6811.insert(parent=${parentReplyId == null ? `\u7559\u8A00#${messageId}` : `\u56DE\u590D#${parentReplyId}`}, \u65B0\u8282\u70B9=#${reply.id})`);
          this._log("heap", `\u5C0F\u9876\u5806 Top-${TOP_K} \u968F\u56DE\u590D\u6570\u53D8\u5316\u91CD\u65B0\u8BA1\u7B97`);
          this._save();
          return {
            status: "published",
            reply: { id: reply.id, messageId, parentReplyId, nickname, content, createdAt: reply.createdAt, avatar: clone(reply.avatar) }
          };
        }
        /* ---------- 撤回上一条：Stack ---------- */
        undoLast(clientId) {
          const cid = String(clientId || "guest");
          const stack = this._getUndo(cid);
          while (stack.length > 0) {
            const id = stack.pop();
            const msg = this.idIndex.get(id);
            if (!msg) continue;
            if (msg.clientId !== cid) continue;
            const replyCount = this.data.replies.filter((r) => r.messageId === id).length;
            if (replyCount > 0) {
              stack.push(id);
              this._log("stack", `Stack.pop() \u2192 #${id} \u5DF2\u6709 ${replyCount} \u6761\u56DE\u590D\uFF0C\u53D6\u6D88\u64A4\u56DE\u5E76\u538B\u56DE\u6808`);
              this._save();
              return { ok: false, reason: "\u8FD9\u6761\u7559\u8A00\u5DF2\u7ECF\u6709\u56DE\u590D\u5566\uFF0C\u4E3A\u4E86\u4E0D\u5F04\u4E22\u5927\u5BB6\u7684\u4E92\u52A8\uFF0C\u4E0D\u80FD\u64A4\u56DE", id };
            }
            this.data.messages = this.data.messages.filter((m) => m.id !== id);
            this.idIndex.delete(id);
            this.likeSets.delete(id);
            this._log("stack", `Stack.pop() \u2192 \u64A4\u56DE\u4E0A\u4E00\u6761\u7559\u8A00 #${id}\uFF0C\u6808\u6DF1\u5EA6 ${stack.length}`);
            this._save();
            return { ok: true, removed: id, depth: stack.length };
          }
          return { ok: false, reason: "\u4F60\u8FD8\u6CA1\u6709\u53EF\u64A4\u56DE\u7684\u7559\u8A00" };
        }
        /* ---------- 用户资料：更新头像并同步该浏览器的历史留言 / 回复 ---------- */
        updateProfile(clientId, avatar) {
          const cid = String(clientId == null ? "" : clientId).slice(0, 80);
          if (!cid.trim()) throw new Error("\u7F3A\u5C11\u6D4F\u89C8\u5668\u6807\u8BC6\uFF0CclientId \u4E0D\u80FD\u4E3A\u7A7A");
          const av = normalizeAvatar(avatar);
          if (!av) throw new Error("\u5934\u50CF\u6570\u636E\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5934\u50CF");
          if (!this.data.profiles) this.data.profiles = {};
          setOwn(this.data.profiles, cid, clone(av));
          let updated = 0;
          for (const m of this.data.messages) {
            if (m.anonymous || m.clientId !== cid) continue;
            m.avatar = clone(av);
            updated++;
          }
          for (const r of this.data.replies) {
            if (r.anonymous || r.clientId !== cid) continue;
            r.avatar = clone(av);
            updated++;
          }
          for (const p of this.queue.toArray()) {
            if (p.anonymous || p.clientId !== cid) continue;
            p.avatar = clone(av);
          }
          this._log("hash", `HashMap profile \u66F4\u65B0\u5934\u50CF \u2192 \u540C\u6B65 ${updated} \u6761\u5386\u53F2\u7559\u8A00/\u56DE\u590D`);
          this._save();
          return { ok: true, updated, avatar: clone(av) };
        }
        /* ---------- 管理台：审核队列 ---------- */
        adminState() {
          return {
            pending: this.queue.toArray().map((p) => {
              const extras = normalizeStyleFields(p.style, p.cardId, p.drawing);
              const avatar = p.anonymous ? clone(ANON_AVATAR) : normalizeAvatar(p.avatar) || profileAvatar(this.data.profiles, p.clientId) || autoAvatar((p.nickname || "\u6749\u8FBE\u540C\u5B66") + ":" + p.id);
              return {
                id: p.id,
                nickname: p.nickname,
                anonymous: !!p.anonymous,
                tag: p.tag,
                content: p.content,
                createdAt: p.createdAt,
                matched: p.matched || [],
                style: extras.style,
                cardId: extras.cardId,
                avatar
              };
            }),
            queueLength: this.queue.length,
            version: this.version
          };
        }
        adminApprove(id) {
          const pid = Number(id);
          const item = this.queue.removeById(pid);
          if (!item) throw new Error("\u5F85\u5BA1\u6838\u8BB0\u5F55\u4E0D\u5B58\u5728\u6216\u5DF2\u5904\u7406");
          const extras = normalizeStyleFields(item.style, item.cardId, item.drawing);
          const avatar = item.anonymous ? clone(ANON_AVATAR) : normalizeAvatar(item.avatar) || profileAvatar(this.data.profiles, item.clientId) || autoAvatar("device:" + (item.clientId || "guest"));
          const msg = {
            id: this.data.nextMsgId++,
            nickname: item.nickname,
            anonymous: !!item.anonymous,
            tag: item.tag,
            content: item.content,
            createdAt: nowISO(),
            clientId: item.clientId,
            likes: [],
            ...extras,
            avatar: clone(avatar)
          };
          this.data.messages.push(msg);
          this.idIndex.set(msg.id, msg);
          this.likeSets.set(msg.id, /* @__PURE__ */ new Set());
          this._getUndo(item.clientId).push(msg.id);
          this._syncPending();
          this._log("queue", `Queue.dequeue(P${pid}) \u2192 \u5BA1\u6838\u901A\u8FC7\uFF0C\u53D1\u5E03\u4E3A\u7559\u8A00 #${msg.id}\uFF0C\u961F\u5217\u5269\u4F59 ${this.queue.length}`);
          this._log("heap", `\u5C0F\u9876\u5806 Top-${TOP_K} \u968F\u65B0\u7559\u8A00\u91CD\u65B0\u8BA1\u7B97`);
          this._save();
          return { ok: true, id: msg.id, queueLength: this.queue.length };
        }
        adminReject(id) {
          const pid = Number(id);
          const item = this.queue.removeById(pid);
          if (!item) throw new Error("\u5F85\u5BA1\u6838\u8BB0\u5F55\u4E0D\u5B58\u5728\u6216\u5DF2\u5904\u7406");
          this._syncPending();
          this._log("queue", `Queue.dequeue(P${pid}) \u2192 \u5BA1\u6838\u9A73\u56DE\uFF0C\u961F\u5217\u5269\u4F59 ${this.queue.length}`);
          this._save();
          return { ok: true, queueLength: this.queue.length };
        }
        adminReset() {
          this.data = this._normalize(this.seed);
          this.data.profiles = {};
          this._rebuildRuntime();
          this.clientLRU.clear();
          this.clientUndo.clear();
          this.ops = [];
          this.version++;
          this._initLogs();
          this._log("sys", "\u5DF2\u91CD\u7F6E\u4E3A\u521D\u59CB\u6F14\u793A\u6570\u636E");
          if (this.persist) this.persist(this.exportData());
          return { ok: true, messages: this.data.messages.length, replies: this.data.replies.length };
        }
      }
      return {
        Trie,
        MinHeap,
        LRUCache,
        Queue,
        Stack,
        Engine,
        computeTopK,
        buildReplyForest,
        hotScoreOf,
        TAGS,
        TAG_NAMES,
        SENSITIVE_WORDS,
        KEYWORDS,
        TOP_K,
        LRU_CAPACITY,
        MAX_MESSAGE_LEN,
        MAX_REPLY_LEN,
        MAX_NICKNAME_LEN,
        AVATAR_EMOJIS,
        AVATAR_THEMES,
        ANON_AVATAR,
        CARD_TEMPLATES,
        CARD_IDS,
        STYLES,
        MAX_AVATAR_BYTES,
        MAX_DRAWING_BYTES,
        normalizeAvatar,
        autoAvatar,
        isDataImage
      };
    });
  }
});

// seed.js
var require_seed = __commonJS({
  "seed.js"(exports, module) {
    function iso(hm) {
      return "2026-12-28T" + hm + ":00+08:00";
    }
    function seedLikes(id, n) {
      const out = [];
      for (let i = 1; i <= n; i++) out.push("seed-like-" + id + "-" + i);
      return out;
    }
    var rawMessages = [
      {
        id: 1,
        nickname: "\u91D1\u6D77\u8DEF\u7684\u665A\u98CE",
        tag: "\u5E73\u5B89\u559C\u4E50",
        time: "09:08",
        likes: 18,
        style: "card",
        cardId: "cream-letter",
        content: "\u613F 2027 \u7684\u6211\u4EEC\uFF0C\u65E9\u516B\u4E0D\u56F0\u3001\u98DF\u5802\u4E0D\u6392\u961F\uFF0C\u665A\u98CE\u91CC\u90FD\u662F\u597D\u6D88\u606F\u3002"
      },
      {
        id: 2,
        nickname: "\u56FE\u4E66\u9986\u4E09\u697C\u5E38\u5BA2",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "09:21",
        likes: 21,
        content: "\u65B0\u5E74\u613F\u671B\uFF1A\u628A\u8BE5\u770B\u7684\u4E66\u770B\u5B8C\uFF0C\u628A\u8BE5\u5199\u7684\u8BBA\u6587\u5199\u5B8C\uFF0C\u628A\u60F3\u53BB\u7684\u8FDC\u65B9\u90FD\u8D70\u4E00\u904D\u3002"
      },
      {
        id: 3,
        nickname: "\u8003\u7814\u4EBA\u5C0F\u5468",
        tag: "\u8003\u7814\u4E0A\u5CB8",
        time: "09:36",
        likes: 33,
        style: "card",
        cardId: "night-firework",
        content: "2027\uFF0C\u4E00\u6218\u6210\u7855\uFF01\u613F\u6BCF\u4E2A\u5728\u56FE\u4E66\u9986\u4EAE\u5230\u6700\u540E\u7684\u591C\u665A\uFF0C\u90FD\u6709\u56DE\u54CD\u3002"
      },
      {
        id: 4,
        nickname: "\u5E72\u996D\u7B2C\u4E00\u540D",
        tag: "\u4E07\u4E8B\u80DC\u610F",
        time: "09:52",
        likes: 14,
        content: "\u795D\u5927\u5BB6\u65B0\u7684\u4E00\u5E74\uFF1A\u8F9B\u8015\u56ED\u7684\u996D\u4E0D\u51C9\uFF0C\u6749\u9526\u82D1\u7684\u6C64\u591F\u70ED\uFF0C\u65E5\u5B50\u6709\u6ECB\u6709\u5473\u3002"
      },
      {
        id: 5,
        nickname: "\u65E9\u516B\u6218\u795E",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "10:05",
        likes: 17,
        content: "2027\uFF0C\u62D2\u7EDD\u62D6\u5EF6\uFF0C\u4ECE\u4ECA\u665A\u65E9\u7761\u5F00\u59CB\uFF08\u4E0D\u662F\uFF09\u3002\u795D\u5927\u5BB6\u8003\u8BD5\u987A\u5229\uFF0C\u95E8\u95E8\u6EE1\u7EE9\uFF01"
      },
      {
        id: 6,
        nickname: "\u4F4F\u5728C\u533A\u7684\u732B",
        tag: "\u5E73\u5B89\u559C\u4E50",
        time: "10:22",
        likes: 12,
        content: "\u5E0C\u671B\u65B0\u7684\u4E00\u5E74\u5BBF\u820D\u70ED\u6C34\u51C6\u65F6\uFF0C\u5FEB\u9012\u51C6\u65F6\u5230\uFF0C\u60F3\u89C1\u7684\u4EBA\u4E5F\u80FD\u51C6\u65F6\u51FA\u73B0\u3002"
      },
      {
        id: 7,
        nickname: "\u6749\u8FBE\u5C0F\u900F\u660E",
        tag: "\u8EAB\u4F53\u5065\u5EB7",
        time: "10:40",
        likes: 9,
        content: "\u65B0\u7684\u4E00\u5E74\uFF0C\u5C11\u71AC\u591C\uFF0C\u591A\u8FD0\u52A8\uFF0C\u6309\u65F6\u5403\u996D\u3002\u8EAB\u4F53\u624D\u662F\u9769\u547D\u7684\u672C\u94B1\uFF0C\u5927\u5BB6\u90FD\u8981\u5065\u5065\u5EB7\u5EB7\uFF01"
      },
      {
        id: 8,
        nickname: "\u91D1\u6D77\u6E56\u7684\u9C7C",
        tag: "\u4E07\u4E8B\u80DC\u610F",
        time: "10:58",
        likes: 15,
        content: "\u613F 2027 \u5E74\u7684\u6BCF\u4E00\u4E2A\u5C0F\u76EE\u6807\uFF0C\u90FD\u80FD\u50CF\u65B0\u5E74\u70DF\u82B1\u4E00\u6837\uFF0C\u7830\u5730\u4E00\u4E0B\u5B9E\u73B0\u3002"
      },
      {
        id: 9,
        nickname: "\u8BA1\u7B97\u673A\u5B66\u9662\u6253\u5DE5\u4EBA",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "11:15",
        likes: 22,
        content: "\u5E0C\u671B\u4EE3\u7801\u4E00\u6B21\u8DD1\u901A\uFF0Cbug \u5C11\u4E00\u70B9\uFF0Coffer \u591A\u4E00\u70B9\uFF0C\u5934\u53D1\u4E5F\u591A\u4E00\u70B9\uFF01"
      },
      {
        id: 10,
        nickname: "\u60F3\u53BB\u770B\u6D77",
        tag: "\u53CB\u8C0A\u957F\u5B58",
        time: "11:33",
        likes: 19,
        style: "card",
        cardId: "ink-plum",
        content: "\u8C22\u8C22\u966A\u6211\u8D70\u8FC7 2026 \u7684\u670B\u53CB\u4EEC\u30022027\uFF0C\u6211\u4EEC\u8FD8\u8981\u4E00\u8D77\u5403\u996D\u3001\u4E00\u8D77\u770B\u6D77\u3001\u4E00\u8D77\u6210\u4E3A\u66F4\u597D\u7684\u4EBA\u3002"
      },
      {
        id: 11,
        nickname: "\u6982\u7387\u8BBA\u5E78\u5B58\u8005",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "11:50",
        likes: 11,
        content: "\u795D\u6240\u6709\u88AB\u6982\u7387\u8BBA\u6298\u78E8\u8FC7\u7684\u540C\u5B66\uFF0C\u65B0\u7684\u4E00\u5E74\u90FD\u80FD\u7B97\u5BF9\u6BCF\u4E00\u9053\u9898\uFF0C\u4E5F\u80FD\u9009\u5BF9\u6BCF\u4E00\u6761\u8DEF\u3002"
      },
      {
        id: 12,
        nickname: "\u5927\u4E00\u65B0\u540C\u5B66",
        tag: "\u4E07\u4E8B\u80DC\u610F",
        time: "12:12",
        likes: 10,
        content: "\u6765\u5230\u6749\u8FBE\u7684\u7B2C\u4E00\u5E74\uFF0C\u8BA4\u8BC6\u4E86\u5F88\u591A\u5F88\u597D\u7684\u4EBA\u3002\u5E0C\u671B 2027 \u7EE7\u7EED\u52C7\u6562\uFF0C\u7EE7\u7EED\u95EA\u95EA\u53D1\u5149\u3002"
      },
      {
        id: 13,
        nickname: "\u91D1\u6D77\u8DEF\u591C\u8DD1\u4EBA",
        tag: "\u8EAB\u4F53\u5065\u5EB7",
        time: "12:35",
        likes: 8,
        content: "2027 \u7EE7\u7EED\u591C\u8DD1\uFF01\u5E0C\u671B\u4F53\u80B2\u9986\u7684\u706F\u591A\u4EAE\u4E00\u4F1A\u513F\uFF0C\u8FD0\u52A8\u573A\u7684\u98CE\u6E29\u67D4\u4E00\u70B9\u3002"
      },
      {
        id: 14,
        nickname: "\u56FE\u4E66\u9986\u9760\u7A97\u4F4D",
        tag: "\u8003\u7814\u4E0A\u5CB8",
        time: "13:00",
        likes: 16,
        style: "card",
        cardId: "jade-bamboo",
        content: "\u7ED9 2027 \u8003\u7814\u7684\u5B66\u957F\u5B66\u59D0\u52A0\u6CB9\uFF0C\u4E5F\u7ED9\u81EA\u5DF1\u6253\u6C14\uFF1A\u6162\u6162\u6765\uFF0C\u6BD4\u8F83\u5FEB\u3002"
      },
      {
        id: 15,
        nickname: "\u4E0D\u60F3\u8D77\u540D",
        tag: "\u5E73\u5B89\u559C\u4E50",
        time: "13:24",
        likes: 13,
        content: "\u65B0\u5E74\u613F\u671B\u5F88\u6734\u7D20\uFF1A\u5BB6\u4EBA\u5E73\u5B89\uFF0C\u670B\u53CB\u987A\u9042\uFF0C\u81EA\u5DF1\u5F00\u5FC3\uFF0C\u4E16\u754C\u548C\u5E73\u3002"
      },
      {
        id: 16,
        nickname: "\u5C0F\u6EE1",
        tag: "\u53CB\u8C0A\u957F\u5B58",
        time: "13:48",
        likes: 7,
        content: "\u5E0C\u671B\u6211\u4EEC\u7684\u53CB\u8C0A\u50CF\u65B0\u5E74\u7684\u6625\u8054\u4E00\u6837\uFF0C\u7EA2\u7EA2\u706B\u706B\uFF0C\u5E74\u5E74\u90FD\u5728\u3002"
      },
      {
        id: 17,
        nickname: "\u8349\u8393\u86CB\u7CD5",
        tag: "\u5E73\u5B89\u559C\u4E50",
        time: "14:10",
        likes: 20,
        style: "card",
        cardId: "peach-blossom",
        content: "\u795D\u5927\u5BB6 2027 \u751C\u5EA6\u8D85\u6807\uFF0C\u70E6\u607C\u6E05\u96F6\uFF0C\u5FEB\u4E50\u548C\u597D\u8FD0\u90FD\u50CF\u5FEB\u9012\u4E00\u6837\u51C6\u65F6\u62B5\u8FBE\u3002"
      },
      {
        id: 18,
        nickname: "\u8BBA\u6587\u4EBA",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "14:32",
        likes: 12,
        content: "\u5E0C\u671B 2027 \u7684\u8BBA\u6587\u987A\u5229\u901A\u8FC7\uFF0C\u7B54\u8FA9\u4E0D\u7D27\u5F20\uFF0C\u5BFC\u5E08\u7684\u4FEE\u6539\u610F\u89C1\u6E29\u67D4\u4E00\u70B9\u3002"
      },
      {
        id: 19,
        nickname: "\u6749\u8FBE\u5E72\u996D\u738B",
        tag: "\u4E07\u4E8B\u80DC\u610F",
        time: "14:55",
        likes: 6,
        content: "\u65B0\u5E74 flag\uFF1A\u628A\u5B66\u6821\u5468\u8FB9\u597D\u5403\u7684\u90FD\u6253\u5361\u4E00\u904D\u3002\u6B22\u8FCE\u5927\u5BB6\u7ED9\u6211\u63A8\u8350\uFF01"
      },
      {
        id: 20,
        nickname: "\u591C\u732B\u5B50",
        tag: "\u8EAB\u4F53\u5065\u5EB7",
        time: "15:18",
        likes: 5,
        content: "\u65B0\u7684\u4E00\u5E74\uFF0C\u5E0C\u671B\u6211\u4EEC\u90FD\u80FD\u5728\u5341\u4E8C\u70B9\u524D\u653E\u4E0B\u624B\u673A\uFF0C\u505A\u4E2A\u5143\u6C14\u6EE1\u6EE1\u7684\u4EBA\u3002\u665A\u5B89\uFF0C2027\u3002"
      },
      {
        id: 21,
        nickname: "\u60F3\u56DE\u5BB6\u8FC7\u5E74",
        tag: "\u5E73\u5B89\u559C\u4E50",
        time: "15:40",
        likes: 18,
        style: "card",
        cardId: "red-gold",
        content: "\u62A2\u7968\u987A\u5229\uFF0C\u56DE\u5BB6\u987A\u5229\uFF0C\u56E2\u5706\u996D\u70ED\u70ED\u95F9\u95F9\u3002\u795D\u5927\u5BB6\u90FD\u80FD\u548C\u6700\u60F3\u89C1\u7684\u4EBA\u4E00\u8D77\u8DE8\u5E74\u3002"
      },
      {
        id: 22,
        nickname: "\u521D\u7EA7\u97E9\u56FD\u8BED\u5B66\u5458",
        tag: "\u5B66\u4E1A\u8FDB\u6B65",
        time: "15:58",
        likes: 8,
        content: "2027\uFF0C\u97E9\u8BED\u8FDB\u6B65\u4E00\u70B9\u70B9\uFF0C\u5355\u8BCD\u591A\u80CC\u4E00\u70B9\u70B9\uFF0CTOPIK \u5206\u6570\u9AD8\u4E00\u70B9\uFF0C\u5FEB\u4E50\u591A\u5F88\u591A\u70B9\uFF01"
      },
      {
        id: 23,
        nickname: "\u6570\u636E\u79D1\u5B66\u5C0F\u840C\u65B0",
        tag: "\u8003\u7814\u4E0A\u5CB8",
        time: "16:15",
        likes: 9,
        content: "\u65B0\u7684\u4E00\u5E74\uFF0C\u5E0C\u671B\u81EA\u5DF1\u7684\u6570\u636E\u5206\u6790\u4E4B\u8DEF\u8D8A\u8D70\u8D8A\u987A\uFF0C\u4E5F\u795D\u6240\u6709\u8FFD\u68A6\u7684\u4EBA\u90FD\u5F97\u507F\u6240\u613F\u3002"
      },
      {
        id: 24,
        nickname: "\u533F\u540D\u540C\u5B66",
        tag: "\u53CB\u8C0A\u957F\u5B58",
        time: "16:32",
        likes: 6,
        anonymous: true,
        content: "\u8C22\u8C22\u4F60\u51FA\u73B0\u5728\u6211\u7684 2026\u30022027\uFF0C\u4E5F\u8BF7\u591A\u591A\u6307\u6559\u5440\u3002"
      }
    ];
    var rawReplies = [
      {
        id: 101,
        messageId: 1,
        parentReplyId: null,
        nickname: "\u91D1\u6D77\u6E56\u7684\u9C7C",
        time: "09:15",
        content: "\u665A\u98CE\u91CC\u90FD\u662F\u597D\u6D88\u606F\uFF0C\u8FD9\u53E5\u6211\u597D\u559C\u6B22\uFF01"
      },
      {
        id: 102,
        messageId: 1,
        parentReplyId: 101,
        nickname: "\u91D1\u6D77\u8DEF\u7684\u665A\u98CE",
        time: "09:17",
        content: "\u501F\u4F60\u5409\u8A00\uFF0C\u4E00\u8D77\u7B49\u597D\u6D88\u606F\uFF01"
      },
      {
        id: 103,
        messageId: 2,
        parentReplyId: null,
        nickname: "\u8003\u7814\u4EBA\u5C0F\u5468",
        time: "09:28",
        content: "\u628A\u60F3\u53BB\u7684\u8FDC\u65B9\u90FD\u8D70\u4E00\u904D\uFF0C\u592A\u6D6A\u6F2B\u4E86\u3002"
      },
      {
        id: 104,
        messageId: 2,
        parentReplyId: 103,
        nickname: "\u56FE\u4E66\u9986\u4E09\u697C\u5E38\u5BA2",
        time: "09:31",
        content: "\u90A3\u5C31\u4ECE 2027 \u7684\u7B2C\u4E00\u573A\u65C5\u884C\u5F00\u59CB\uFF01"
      },
      {
        id: 105,
        messageId: 3,
        parentReplyId: null,
        nickname: "\u56FE\u4E66\u9986\u9760\u7A97\u4F4D",
        time: "09:42",
        content: "\u540C\u4E00\u4E2A\u81EA\u4E60\u5BA4\u7684\u6218\u53CB\uFF0C2027 \u4E00\u8D77\u4E0A\u5CB8\uFF01"
      },
      {
        id: 106,
        messageId: 3,
        parentReplyId: 105,
        nickname: "\u8003\u7814\u4EBA\u5C0F\u5468",
        time: "09:45",
        content: "\u5E76\u80A9\u4F5C\u6218\uFF0C\u9876\u5CF0\u76F8\u89C1\uFF01"
      },
      {
        id: 107,
        messageId: 3,
        parentReplyId: 106,
        nickname: "\u5C0F\u6EE1",
        time: "09:48",
        content: "\u5E26\u4E0A\u6211\u5E26\u4E0A\u6211\uFF0C2027 \u9876\u5CF0\u76F8\u89C1\uFF01"
      },
      {
        id: 108,
        messageId: 4,
        parentReplyId: null,
        nickname: "\u6749\u8FBE\u5E72\u996D\u738B",
        time: "09:58",
        content: "\u8F9B\u8015\u56ED\u548C\u6749\u9526\u82D1\u90FD\u88AB\u4F60\u70B9\u540D\u4E86\uFF0C\u54C8\u54C8\u3002"
      },
      {
        id: 109,
        messageId: 5,
        parentReplyId: null,
        nickname: "\u56FE\u4E66\u9986\u4E09\u697C\u5E38\u5BA2",
        time: "10:12",
        content: "\u62D2\u7EDD\u62D6\u5EF6 +1\uFF0C\u4ECA\u665A\u4E00\u5B9A\u65E9\u7761\uFF01"
      },
      {
        id: 110,
        messageId: 5,
        parentReplyId: 109,
        nickname: "\u65E9\u516B\u6218\u795E",
        time: "10:14",
        content: "\u54C8\u54C8\uFF0C\u660E\u665A\u518D\u8BF4\u4E00\u6B21\u3002"
      },
      {
        id: 111,
        messageId: 6,
        parentReplyId: null,
        nickname: "\u91D1\u6D77\u6E56\u7684\u9C7C",
        time: "10:28",
        content: "\u5FEB\u9012\u51C6\u65F6\u5230\u592A\u91CD\u8981\u4E86\uFF01"
      },
      {
        id: 112,
        messageId: 8,
        parentReplyId: null,
        nickname: "\u60F3\u53BB\u770B\u6D77",
        time: "11:04",
        content: "\u613F\u4F60\u7684\u6BCF\u4E2A\u5C0F\u76EE\u6807\u90FD\u7830\u7830\u5B9E\u73B0\uFF01"
      },
      {
        id: 113,
        messageId: 9,
        parentReplyId: null,
        nickname: "\u5C0F\u6EE1",
        time: "11:22",
        content: "\u795D offer \u591A\u591A\uFF0C\u5934\u53D1\u4E5F\u591A\u591A\uFF01"
      },
      {
        id: 114,
        messageId: 9,
        parentReplyId: 113,
        nickname: "\u8BA1\u7B97\u673A\u5B66\u9662\u6253\u5DE5\u4EBA",
        time: "11:25",
        content: "\u90A3\u6211\u8981\u628A\u8FD9\u6761\u795D\u798F\u8F6C\u7ED9\u7F16\u8BD1\u5668\u3002"
      },
      {
        id: 115,
        messageId: 10,
        parentReplyId: null,
        nickname: "\u91D1\u6D77\u8DEF\u7684\u665A\u98CE",
        time: "11:40",
        content: "\u4E00\u8D77\u5403\u996D\u3001\u4E00\u8D77\u770B\u6D77\u3001\u4E00\u8D77\u53D8\u597D\uFF0C\u8BF4\u5B9A\u4E86\uFF01"
      },
      {
        id: 116,
        messageId: 10,
        parentReplyId: 115,
        nickname: "\u60F3\u53BB\u770B\u6D77",
        time: "11:43",
        content: "\u8BF4\u5B9A\u4E86\uFF0C\u6691\u5047\u5C31\u53BB\u770B\u6D77\uFF01"
      },
      {
        id: 117,
        messageId: 11,
        parentReplyId: null,
        nickname: "\u8003\u7814\u4EBA\u5C0F\u5468",
        time: "11:58",
        content: "\u7B97\u5BF9\u6BCF\u4E00\u9053\u9898\uFF0C\u4E5F\u9009\u5BF9\u6BCF\u4E00\u6761\u8DEF\uFF0C\u8BF4\u5F97\u597D\uFF01"
      },
      {
        id: 118,
        messageId: 12,
        parentReplyId: null,
        nickname: "\u6749\u8FBE\u5E72\u996D\u738B",
        time: "12:20",
        content: "\u6B22\u8FCE\u6765\u5230\u6749\u8FBE\uFF0C2027 \u7EE7\u7EED\u95EA\u95EA\u53D1\u5149\uFF01"
      },
      {
        id: 119,
        messageId: 14,
        parentReplyId: null,
        nickname: "\u56FE\u4E66\u9986\u9760\u7A97\u4F4D",
        time: "13:08",
        content: "\u6162\u6162\u6765\uFF0C\u6BD4\u8F83\u5FEB\u3002\u8C22\u8C22\u4F60\u7684\u9F13\u52B1\uFF01"
      },
      {
        id: 120,
        messageId: 15,
        parentReplyId: null,
        nickname: "\u8349\u8393\u86CB\u7CD5",
        time: "13:32",
        content: "\u5BB6\u4EBA\u5E73\u5B89\u3001\u670B\u53CB\u987A\u9042\u3001\u81EA\u5DF1\u5F00\u5FC3\uFF0C\u8FD9\u4E9B\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0\uFF01"
      },
      {
        id: 121,
        messageId: 17,
        parentReplyId: null,
        nickname: "\u60F3\u56DE\u5BB6\u8FC7\u5E74",
        time: "14:18",
        content: "\u751C\u5EA6\u8D85\u6807 +1\uFF0C\u70E6\u607C\u6E05\u96F6\uFF01"
      },
      {
        id: 122,
        messageId: 17,
        parentReplyId: 121,
        nickname: "\u8349\u8393\u86CB\u7CD5",
        time: "14:21",
        content: "\u5FEB\u4E50\u548C\u597D\u8FD0\u4E00\u8D77\u51C6\u65F6\u62B5\u8FBE\uFF5E"
      },
      {
        id: 123,
        messageId: 18,
        parentReplyId: null,
        nickname: "\u4E0D\u60F3\u8D77\u540D",
        time: "14:40",
        content: "\u8BBA\u6587\u987A\u5229\u901A\u8FC7\uFF0C\u7B54\u8FA9\u4E0D\u7D27\u5F20\uFF0C\u52A0\u6CB9\uFF01"
      },
      {
        id: 124,
        messageId: 19,
        parentReplyId: null,
        nickname: "\u5E72\u996D\u7B2C\u4E00\u540D",
        time: "15:05",
        content: "\u63A8\u8350\u8F9B\u8015\u56ED\u7684\u756A\u8304\u725B\u8169\u996D\uFF01"
      },
      {
        id: 125,
        messageId: 21,
        parentReplyId: null,
        nickname: "\u6749\u8FBE\u5C0F\u900F\u660E",
        time: "15:48",
        content: "\u62A2\u7968\u987A\u5229\uFF0C\u56DE\u5BB6\u56E2\u5706\uFF01"
      },
      {
        id: 126,
        messageId: 21,
        parentReplyId: 125,
        nickname: "\u60F3\u56DE\u5BB6\u8FC7\u5E74",
        time: "15:51",
        content: "\u5DF2\u7ECF\u5B9A\u597D\u95F9\u949F\u51C6\u5907\u62A2\u7968\u4E86\uFF01"
      }
    ];
    var messages = rawMessages.map((m) => {
      const out = {
        id: m.id,
        nickname: m.nickname,
        anonymous: !!m.anonymous,
        tag: m.tag,
        content: m.content,
        createdAt: iso(m.time),
        clientId: "seed-device-" + m.id,
        likes: seedLikes(m.id, m.likes)
      };
      if (m.style) {
        out.style = m.style;
        out.cardId = m.cardId;
      }
      return out;
    });
    var replies = rawReplies.map((r) => ({
      id: r.id,
      messageId: r.messageId,
      parentReplyId: r.parentReplyId,
      nickname: r.nickname,
      anonymous: false,
      content: r.content,
      createdAt: iso(r.time),
      clientId: "seed-reply-device-" + r.id
    }));
    module.exports = {
      meta: {
        title: "\u5C81\u5C81\u6709\u8A00 \xB7 2027 \u65B0\u5E74\u7559\u8A00\u5899",
        subtitle: "\u6570\u636E\u7ED3\u6784\u8BFE\u7A0B\u8BBE\u8BA1 \xB7 \u5C0F\u7EC4\u9879\u76EE",
        seededAt: "2026-12-28T09:00:00+08:00"
      },
      messages,
      replies,
      pending: [],
      nextMsgId: 25,
      nextReplyId: 201,
      nextPendingId: 1
    };
  }
});

// netlify/lib/core.js
var require_core = __commonJS({
  "netlify/lib/core.js"(exports, module) {
    "use strict";
    var { getStore } = require_main3();
    var { Engine, Stack, LRUCache, LRU_CAPACITY } = require_engine();
    var seed = require_seed();
    var STORE_NAME = "suisui-wall";
    var KEY = "state-v2";
    var MAX_BODY = 2 * 1024 * 1024;
    var ADMIN_KEY = String(process.env.ADMIN_KEY || "2027");
    var store = null;
    var baseEngine = new Engine(seed);
    var cache = null;
    function json(statusCode, obj) {
      return {
        statusCode,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        },
        body: JSON.stringify(obj)
      };
    }
    function getHeader(event, name) {
      const h = event.headers || {};
      for (const k of Object.keys(h)) if (k.toLowerCase() === name) return h[k];
      return "";
    }
    function isConflict(e) {
      if (!e) return false;
      const status = e.status || e.statusCode || e.response && e.response.status;
      return status === 412 || e.code === "PreconditionFailed" || /precondition|etag|conflict|412/i.test(String(e.message || ""));
    }
    function storageError(cause) {
      const err = new Error("\u4E91\u7AEF\u5B58\u50A8\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      err.isStorage = true;
      err.cause = cause;
      return err;
    }
    function revOf(entry, fallback) {
      if (!entry) return fallback || 0;
      const meta = entry.metadata || {};
      const raw = meta.rev != null ? meta.rev : entry.data && entry.data._cloudRev;
      const n = Number(raw);
      return Number.isFinite(n) ? n : fallback || 0;
    }
    function hydrateRuntime(engine, data) {
      const rt = data && data._cloudRuntime;
      if (!rt) return engine;
      if (rt.undo && typeof rt.undo === "object") {
        for (const cid of Object.keys(rt.undo)) {
          const ids = Array.isArray(rt.undo[cid]) ? rt.undo[cid] : [];
          if (!ids.length) continue;
          const st = new Stack();
          for (const id of ids) st.push(Number(id));
          engine.clientUndo.set(cid, st);
        }
      }
      if (rt.lru && typeof rt.lru === "object") {
        for (const cid of Object.keys(rt.lru)) {
          const saved = rt.lru[cid] || {};
          const order = Array.isArray(saved.order) ? saved.order : [];
          const lru = new LRUCache(LRU_CAPACITY);
          for (const id of order.slice().reverse()) lru.put(Number(id), Number(id));
          lru.hits = Number(saved.hits) || 0;
          lru.misses = Number(saved.misses) || 0;
          lru.evictions = Number(saved.evictions) || 0;
          engine.clientLRU.set(cid, lru);
        }
      }
      return engine;
    }
    function buildRuntime(engine) {
      const undo = {};
      for (const [cid, st] of engine.clientUndo) {
        if (st && Array.isArray(st.items) && st.items.length) undo[cid] = st.items.slice();
      }
      const lru = {};
      for (const [cid, c] of engine.clientLRU) {
        const s = c.stats();
        if (s.order.length || s.hits || s.misses || s.evictions) {
          lru[cid] = { order: s.order.slice(), hits: s.hits, misses: s.misses, evictions: s.evictions };
        }
      }
      return { undo, lru };
    }
    async function loadFromBlob() {
      const entry = await store.getWithMetadata(KEY, { type: "json", consistency: "strong" });
      if (entry && entry.data != null) {
        const engine = new Engine(seed, { data: entry.data });
        hydrateRuntime(engine, entry.data);
        return {
          engine,
          etag: entry.etag || null,
          rev: revOf(entry, 0)
        };
      }
      return { engine: new Engine(seed), etag: null, rev: 0 };
    }
    async function syncCache(force) {
      const cur = cache;
      if (cur && !force) {
        const entry = await store.getWithMetadata(KEY, {
          type: "json",
          consistency: "strong",
          etag: cur.etag || void 0
        });
        if (entry === null) {
          const next2 = { engine: new Engine(seed), etag: null, rev: cur.rev || 0 };
          cache = next2;
          return next2;
        }
        if (entry.data != null) {
          const engine = new Engine(seed, { data: entry.data });
          hydrateRuntime(engine, entry.data);
          const next2 = {
            engine,
            etag: entry.etag || null,
            rev: revOf(entry, cur.rev || 0)
          };
          cache = next2;
          return next2;
        } else if (entry.etag) {
          cur.etag = entry.etag;
        }
        return cur;
      }
      const next = await loadFromBlob();
      cache = next;
      return next;
    }
    async function readState(clientId) {
      let c;
      try {
        c = await syncCache(false);
      } catch (e) {
        throw storageError(e);
      }
      const st = c.engine.getState(clientId);
      st.version = c.rev || 0;
      st.cloud = true;
      return st;
    }
    async function readAdminState() {
      let c;
      try {
        c = await syncCache(false);
      } catch (e) {
        throw storageError(e);
      }
      const st = c.engine.adminState();
      st.version = c.rev || 0;
      return st;
    }
    var mutationChain = Promise.resolve();
    function runMutation(handler) {
      const run = () => runMutationInner(handler);
      const next = mutationChain.then(run, run);
      mutationChain = next.catch(() => {
      });
      return next;
    }
    async function runMutationInner(handler) {
      let lastConflict = null;
      for (let attempt = 0; attempt < 12; attempt++) {
        let c;
        try {
          c = await syncCache(false);
        } catch (e) {
          throw storageError(e);
        }
        let result;
        try {
          result = handler(c.engine);
        } catch (e) {
          cache = null;
          throw e;
        }
        const newRev = (c.rev || 0) + 1;
        const data = c.engine.exportData();
        data._cloudRev = newRev;
        data._cloudRuntime = buildRuntime(c.engine);
        try {
          const opts = { metadata: { rev: newRev } };
          if (c.etag) opts.onlyIfMatch = c.etag;
          else opts.onlyIfNew = true;
          const res = await store.setJSON(KEY, data, opts);
          if (res && res.modified) {
            c.etag = res.etag || c.etag || null;
            c.rev = newRev;
            return result;
          }
          lastConflict = new Error("\u5E76\u53D1\u5199\u5165\u51B2\u7A81");
          cache = null;
          await new Promise((r) => setTimeout(r, 15 + attempt * 15 + Math.floor(Math.random() * 30)));
        } catch (e) {
          cache = null;
          if (isConflict(e)) {
            lastConflict = e;
            await new Promise((r) => setTimeout(r, 15 + attempt * 15 + Math.floor(Math.random() * 30)));
            continue;
          }
          throw storageError(e);
        }
      }
      const err = new Error("\u4E91\u7AEF\u6570\u636E\u66F4\u65B0\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      err.isBusy = true;
      err.cause = lastConflict;
      throw err;
    }
    function parseEvent(event) {
      let u;
      try {
        u = new URL(event.rawUrl || "https://local" + (event.path || "/"));
      } catch (e) {
        u = new URL("https://local" + (event.path || "/"));
      }
      if (event.queryStringParameters) {
        for (const [k, v] of Object.entries(event.queryStringParameters)) {
          if (v != null && !u.searchParams.has(k)) u.searchParams.set(k, v);
        }
      }
      let path = u.pathname;
      const idx = path.indexOf("/api/");
      if (idx >= 0) path = path.slice(idx);
      else if (/\/api$/.test(path)) path = "/api";
      return { path, query: u.searchParams };
    }
    function readJson(event) {
      if (event.body == null || event.body === "") return {};
      let raw = event.body;
      if (event.isBase64Encoded) raw = Buffer.from(String(raw), "base64").toString("utf8");
      if (Buffer.byteLength(String(raw), "utf8") > MAX_BODY) {
        const err = new Error("\u8BF7\u6C42\u4F53\u8FC7\u5927\uFF08\u4E0A\u9650 2 MB\uFF09");
        err.statusCode = 413;
        throw err;
      }
      try {
        return JSON.parse(String(raw));
      } catch (e) {
        const err = new Error("\u8BF7\u6C42\u6570\u636E\u4E0D\u662F\u5408\u6CD5\u7684 JSON");
        err.statusCode = 400;
        throw err;
      }
    }
    async function handleEvent(event) {
      const method = String(event.httpMethod || "GET").toUpperCase();
      if (method === "OPTIONS") return { statusCode: 204, headers: { "Cache-Control": "no-store" }, body: "" };
      try {
        store = getStore({ name: STORE_NAME, consistency: "strong" });
        const { path, query } = parseEvent(event);
        if (method === "GET" && path === "/api/health") {
          return json(200, { ok: true, name: "newyear-wall", version: cache ? cache.rev || 0 : 0, cloud: "netlify", time: Date.now() });
        }
        if (method === "GET" && path === "/api/state") {
          return json(200, await readState(query.get("clientId") || "guest"));
        }
        if (method === "GET" && path === "/api/check") {
          return json(200, baseEngine.check(query.get("text") || ""));
        }
        if (method === "GET" && path === "/api/suggest") {
          const q = query.get("q") || "";
          return json(200, { q, suggestions: baseEngine.suggest(q) });
        }
        if (method === "POST" && path === "/api/check") {
          const body = readJson(event);
          return json(200, baseEngine.check(body.text || ""));
        }
        if (method === "POST" && path === "/api/message") {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.postMessage(body)));
        }
        if (method === "POST" && path === "/api/profile") {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.updateProfile(body.clientId, body.avatar)));
        }
        let m = path.match(/^\/api\/message\/(\d+)\/like$/);
        if (method === "POST" && m) {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.likeMessage(Number(m[1]), body.clientId)));
        }
        m = path.match(/^\/api\/message\/(\d+)\/view$/);
        if (method === "POST" && m) {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.viewMessage(Number(m[1]), body.clientId)));
        }
        m = path.match(/^\/api\/message\/(\d+)\/reply$/);
        if (method === "POST" && m) {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.addReply({ ...body, messageId: Number(m[1]) })));
        }
        if (method === "POST" && path === "/api/undo") {
          const body = readJson(event);
          return json(200, await runMutation((e) => e.undoLast(body.clientId)));
        }
        if (path.startsWith("/api/admin/")) {
          if (String(getHeader(event, "x-admin-key") || "") !== ADMIN_KEY) {
            return json(401, { error: "\u7BA1\u7406\u53E3\u4EE4\u4E0D\u6B63\u786E" });
          }
          if (method === "GET" && path === "/api/admin/pending") {
            return json(200, await readAdminState());
          }
          if (method === "POST" && path === "/api/admin/reset") {
            return json(200, await runMutation((e) => e.adminReset()));
          }
          m = path.match(/^\/api\/admin\/approve\/(\d+)$/);
          if (method === "POST" && m) {
            return json(200, await runMutation((e) => e.adminApprove(Number(m[1]))));
          }
          m = path.match(/^\/api\/admin\/reject\/(\d+)$/);
          if (method === "POST" && m) {
            return json(200, await runMutation((e) => e.adminReject(Number(m[1]))));
          }
        }
        return json(404, { error: "\u63A5\u53E3\u4E0D\u5B58\u5728" });
      } catch (e) {
        if (e && e.statusCode) return json(e.statusCode, { error: e.message });
        if (e && (e.isStorage || e.isBusy)) {
          console.error("[cloud-api]", e.cause || e);
          return json(503, { error: e.message || "\u4E91\u7AEF\u670D\u52A1\u6682\u65F6\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5" });
        }
        const msg = e && e.message ? e.message : "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF";
        const status = /不存在|不能为空|不能超过|请选择|不合法|已被撤回|还没有|已有回复|待审核记录|头像|贺卡|样式|图片|JSON/.test(msg) ? 400 : 500;
        if (status === 500) console.error("[cloud-api]", method, e);
        return json(status, { error: status === 500 ? "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF" : msg });
      }
    }
    module.exports = { handleEvent };
  }
});

// netlify/src/api.mjs
var import_core = __toESM(require_core(), 1);
var api_default = async (req, context) => {
  const url = new URL(req.url);
  const headers = {};
  req.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value;
  });
  let body;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = await req.text();
  }
  const event = {
    httpMethod: req.method,
    rawUrl: req.url,
    path: url.pathname,
    headers,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
    body,
    isBase64Encoded: false
  };
  const res = await import_core.default.handleEvent(event);
  return new Response(res.body == null ? "" : res.body, { status: res.statusCode, headers: res.headers });
};
export {
  api_default as default
};
