// ─── Default Connection ──────────────────────────────────────────────
export const DEFAULT_API_TARGET = '127.0.0.1';
export const DEFAULT_API_PORT = 53200;

export const HTTP_CODE_FOR_SUCCESS = 200;
export const RESULT_CODE_FOR_SUCCESS = 0;

// ─── Site IDs ────────────────────────────────────────────────────────
/** Other Site / Custom Page */
export const DEFAULT_SITE_ID_CUSTOM_PAGE = 21;
/** Blank Page */
export const DEFAULT_SITE_ID_BLANK_PAGE = 22;

// ─── Default Group ───────────────────────────────────────────────────
export const DEFAULT_GROUP_ID = 1;

// ─── API Actions ─────────────────────────────────────────────────────
export const Action = {
    // Profile
    PROFILE_LIST: 'profile-list',
    PROFILE_OPEN: 'profile-open',
    PROFILE_OPEN_WITH_FINGERPRINT: 'profile-open-with-random-fingerprint',
    PROFILE_CLOSE: 'profile-close',
    PROFILE_CLOSE_IN_BATCHES: 'profile-close-in-batches',
    PROFILE_OPENED_LIST: 'profile-opened-list',
    PROFILE_NATIVE_OPENED_LIST: 'native-client-profile-opened-list',
    PROFILE_OPENED_LIST_ARRANGE_TILE: 'profile-opened-list-arrange-tile',

    PROFILE_CREATE: 'profile-create',
    PROFILE_UPDATE: 'profile-update',
    PROFILE_DELETE: 'profile-delete',
    PROFILE_COPY: 'profile-copy',

    PROFILE_CLEAR_CACHE: 'profile-clear-cache',
    PROFILE_CLEAR_CACHE_AND_COOKIES: 'profile-clear-cache-and-cookies',
    PROFILE_GET_COOKIES: 'profile-get-cookies',
    PROFILE_UPDATE_COOKIES: 'profile-update-cookies',
    PROFILE_EMPTY_RECYCLE_BIN: 'empty-recycle-bin',

    PROFILE_UPDATE_GROUPS_IN_BATCHES: 'profile-update-groups-in-batches',

    PROFILE_UPDATE_PROXY_TRAFFIC_PACKAGE: 'profile-update-proxy-for-purchased-traffic-package',
    PROFILE_UPDATE_PROXY_PURCHASED: 'profile-update-proxy-for-purchased-proxy',
    PROFILE_UPDATE_PROXY_CUSTOM: 'profile-update-proxy-for-custom-proxy',

    PROFILE_RANDOM_FINGERPRINT: 'profile-random-fingerprint-configuration',

    PROFILE_TRANSFER_CODE_CREATE: 'profile-transfer-code-create',
    PROFILE_TRANSFER_CANCEL: 'profile-transfer-cancel',
    PROFILE_TRANSFER_CODE_IMPORT: 'profile-transfer-code-import',
    PROFILE_TRANSFER_RECORD_LIST: 'profile-transfer-record-list',

    // Group
    GROUP_LIST: 'group-list',
    GROUP_CREATE: 'group-create',
    GROUP_UPDATE: 'group-update',
    GROUP_DELETE: 'group-delete',

    // Tag
    TAG_LIST: 'tag-list',
    TAG_CREATE: 'tag-create',
    TAG_UPDATE: 'tag-update',
    TAG_DELETE: 'tag-delete',

    // Traffic Package
    TRAFFIC_PACKAGE_LIST: 'traffic-package-list',

    // Proxy
    PROXY_LIST: 'proxy-list',
    PROXY_CREATE: 'proxy-create',
    PROXY_UPDATE: 'proxy-update',
    PROXY_DELETE: 'proxy-delete',

    // Proxy Tag
    PROXY_TAG_LIST: 'proxy-tag-list',
    PROXY_TAG_CREATE: 'proxy-tag-create',
    PROXY_TAG_UPDATE: 'proxy-tag-update',
    PROXY_TAG_DELETE: 'proxy-tag-delete',

    // Gateway
    GATEWAY_LIST: 'gateway-list',
    GATEWAY_SWITCH: 'gateway-switch',
} as const;

// ─── Proxy Mode ──────────────────────────────────────────────────────
export enum ProxyMode {
    TRAFFIC_PACKAGE = 1,
    CUSTOM = 2,
    PURCHASED = 3,
    EXTRACT_FROM_URL = 4,
}

export const DEFAULT_PROXY_MODE = ProxyMode.CUSTOM;

// ─── Proxy Type ──────────────────────────────────────────────────────
export enum ProxyType {
    DIRECT = 'direct',
    HTTP = 'http',
    HTTPS = 'https',
    SOCKS5 = 'socks5',
    SSH = 'ssh',
}

// ─── Proxy Check Line ────────────────────────────────────────────────
export const PROXY_CHECK_LINE_GLOBAL = 'global_line';
export const PROXY_CHECK_LINE_CN = 'cn_line';
export const DEFAULT_PROXY_CHECK_LINE = PROXY_CHECK_LINE_GLOBAL;

// ─── Proxy Data Format ───────────────────────────────────────────────
export const PROXY_DATA_FORMAT_TYPE_TXT = 'txt';
export const PROXY_DATA_FORMAT_TYPE_JSON = 'json';

export const PROXY_DATA_TXT_FORMAT_LIST = [
    'ip:port',
    'ip:port:username:password',
    'username:password@ip:port',
    'ip:port@username:password',
    'username:password:ip:port',
] as const;

export const PROXY_DATA_JSON_FORMAT: Record<string, string | null> = {
    ip: 'ip',
    port: 'port',
    username: null,
    password: null,
};

// ─── Proxy Extraction Method ─────────────────────────────────────────
export const PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_INVALID = 'invalid';
export const PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_OPEN = 'every_type';

// ─── Data Package Gateway ────────────────────────────────────────────
export const DEFAULT_DATA_PACKAGE_GATEWAY = 'Default';

// Provider A
export const DataPackageProviderAGateway = {
    GEO: 'GEO',
    US: 'US',
    SG: 'SG',
    AU: 'AU',
    CN_US: 'CN-US',
    CN_US2: 'CN-US2',
    CN_SG: 'CN-SG',
} as const;

// Provider B
export const DataPackageProviderBGateway = {
    HK: 'HK',
    US: 'US',
    SEA: 'SEA',
    EU: 'EU',
    GB: 'GB',
    UA: 'UA',
    IN: 'IN',
    TH: 'TH',
    JP: 'JP',
    CN_HK: 'CN-HK',
    CN_HK2: 'CN-HK2',
} as const;

// Legacy Traffic Package Gateway (deprecated, replaced by DataPackageProviderAGateway)
export const DEFAULT_TRAFFIC_PACKAGE_GATEWAY = 'Default';
export const TrafficPackageGateway = {
    GEO: 'GEO',
    US: 'US',
    SG: 'SG',
    AU: 'AU',
    CN_US: 'CN-US',
    CN_US2: 'CN-US2',
    CN_SG: 'CN-SG',
} as const;

// ─── Profile Colors ──────────────────────────────────────────────────
export const DEFAULT_PROFILE_COLOR_LIST = [
    '#FF6666',
    '#FF8C00',
    '#FFD700',
    '#90EE90',
    '#00CED1',
    '#1E90FF',
    '#CC9966',
    '#FFCC99',
    '#C71585',
    '#FF0033',
] as const;

// ─── Transfer Code ───────────────────────────────────────────────────
export const TRANSFER_PROXY_MODE_SHARING = 1;
export const TRANSFER_PROXY_MODE_TRANSFER = 2;

export const TRANSFER_RECORD_LIST_TYPE_TRANSFER = 1;
export const TRANSFER_RECORD_LIST_TYPE_IMPORT = 2;

// ─── Device Name Source ──────────────────────────────────────────────
export enum DeviceNameSource {
    FOLLOW_OS = 0,
    RANDOM = 1,
    CUSTOM = 2,
}
