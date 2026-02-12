// ixBrowser Local API — TypeScript Client
// https://www.ixbrowser.com/doc/v2/local-api/en

export { IXBrowserClient, type OpenProfileResult, type ArrangeTileOptions } from './client.js';

export { IXBrowserError, UnexpectedError, HttpError, ResponseError } from './errors.js';

export { Profile, Proxy, Preference, Fingerprint } from './entities.js';
export type {
    IProfileConfig,
    IProxyConfig,
    IPreferenceConfig,
    IFingerprintConfig,
} from './entities.js';

export {
    // Connection
    DEFAULT_API_TARGET,
    DEFAULT_API_PORT,

    // Actions
    Action,

    // Proxy modes & types
    ProxyMode,
    ProxyType,
    DEFAULT_PROXY_MODE,

    // Proxy check lines
    PROXY_CHECK_LINE_GLOBAL,
    PROXY_CHECK_LINE_CN,
    DEFAULT_PROXY_CHECK_LINE,

    // Proxy data formats
    PROXY_DATA_FORMAT_TYPE_TXT,
    PROXY_DATA_FORMAT_TYPE_JSON,
    PROXY_DATA_TXT_FORMAT_LIST,
    PROXY_DATA_JSON_FORMAT,
    PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_INVALID,
    PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_OPEN,

    // Gateways
    DEFAULT_DATA_PACKAGE_GATEWAY,
    DataPackageProviderAGateway,
    DataPackageProviderBGateway,
    DEFAULT_TRAFFIC_PACKAGE_GATEWAY,
    TrafficPackageGateway,

    // Sites
    DEFAULT_SITE_ID_CUSTOM_PAGE,
    DEFAULT_SITE_ID_BLANK_PAGE,

    // Profile colors
    DEFAULT_PROFILE_COLOR_LIST,

    // Transfer
    TRANSFER_PROXY_MODE_SHARING,
    TRANSFER_PROXY_MODE_TRANSFER,
    TRANSFER_RECORD_LIST_TYPE_TRANSFER,
    TRANSFER_RECORD_LIST_TYPE_IMPORT,

    // Device name
    DeviceNameSource,
} from './consts.js';
