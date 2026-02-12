import {
    ProxyMode,
    ProxyType,
    DeviceNameSource,
    DEFAULT_PROFILE_COLOR_LIST,
    DEFAULT_SITE_ID_CUSTOM_PAGE,
    DEFAULT_SITE_ID_BLANK_PAGE,
    DEFAULT_PROXY_CHECK_LINE,
    DEFAULT_TRAFFIC_PACKAGE_GATEWAY,
    PROXY_DATA_FORMAT_TYPE_TXT,
    PROXY_DATA_FORMAT_TYPE_JSON,
    PROXY_DATA_TXT_FORMAT_LIST,
    PROXY_DATA_JSON_FORMAT,
    PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_INVALID,
} from './consts.js';

// ─── Interfaces ──────────────────────────────────────────────────────

export interface IProxyConfig {
    proxy_mode?: number;
    proxy_id?: number;
    proxy_type?: string;
    proxy_ip?: string;
    proxy_port?: string | number;
    proxy_user?: string;
    proxy_password?: string;
    proxy_check_line?: string;
    country?: string;
    city?: string;
    gateway?: string;
    traffic_package_ip_policy?: number;
    ip_detection?: number;
    enable_bypass?: boolean;
    bypass_list?: string;
    proxy_service?: string;
    proxy_data_format_type?: string;
    proxy_data_txt_format?: string;
    proxy_data_json_format?: Record<string, string | null>;
    proxy_extraction_method?: string;
    proxy_url?: string;
    use_system_proxy?: number;
}

export interface IPreferenceConfig {
    cookies_backup?: number;
    indexed_db_backup?: number;
    local_storage_backup?: number;
    extension_data_backup?: number;
    label_management?: number;
    open_url?: string;
    block_image?: number;
    block_audio?: number;
    load_profile_info_page?: number;
    block_password_pages?: number;
    block_restore_pages?: number;
    block_popup_blocking?: number;
    show_password?: number;
    load_bookmarks?: number;
    show_bookmarks_bar?: number;
}

export interface IFingerprintConfig {
    ua_type?: number;
    ua_info?: string;
    platform?: string;
    hide_debug_panel?: number;
    kernel_version?: string;
    device_name_source?: number;
    device_name?: string;
    hardware_concurrency?: number;
    device_memory?: number;
    br_version?: string;
    language_type?: number;
    language?: string;
    timezone_type?: number;
    timezone?: string;
    location_type?: number;
    location?: string;
    longitude?: number;
    latitude?: number;
    accuracy?: number;
    resolving_power_type?: number;
    resolving_power?: string;
    fonts_type?: number;
    fonts?: string;
    webrtc?: number;
    webgl_data_type?: number;
    webgl_image?: number;
    webgl_factory?: string;
    webgl_info?: string;
    webgpu_data_type?: number;
    javascript_memory_type?: number;
    canvas_type?: number;
    audio_context?: number;
    media_equipment?: number;
    client_rects?: number;
    speech_voices?: number;
    product_type?: number;
    track?: number;
    allow_scan_ports?: number;
    allow_scan_ports_content?: string;
    cloudflare_challenge_bypassing?: number;
}

export interface IProfileConfig {
    profile_id?: number;
    new_profile_id?: number;
    site_id?: number;
    site_url?: string;
    color?: string;
    name?: string;
    note?: string;
    group_id?: number;
    tag?: string | string[];
    username?: string;
    password?: string;
    tfa_secret?: string;
    cookie?: string;
    proxy_config?: IProxyConfig;
    fingerprint_config?: IFingerprintConfig;
    preference_config?: IPreferenceConfig;
}

// ─── Helper: strip undefined values ──────────────────────────────────

function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
        if (value !== undefined) {
            result[key] = value;
        }
    }
    return result as Partial<T>;
}

// ─── Proxy Builder ───────────────────────────────────────────────────

export class Proxy {
    proxyMode?: number;
    proxyId?: number;
    proxyType?: string;
    proxyIp?: string;
    proxyPort?: string | number;
    proxyUser?: string;
    proxyPassword?: string;
    proxyCheckLine?: string;
    country?: string;
    city?: string;
    gateway?: string;
    trafficPackageIpPolicy?: number;
    ipDetection?: number;
    enableBypass?: boolean;
    bypassList?: string;
    proxyService?: string;
    proxyDataFormatType?: string;
    proxyDataTxtFormat?: string;
    proxyDataJsonFormat?: Record<string, string | null>;
    proxyExtractionMethod?: string;
    proxyUrl?: string;
    useSystemProxy?: number;

    constructor(config?: IProxyConfig) {
        if (config) {
            this.proxyMode = config.proxy_mode;
            this.proxyId = config.proxy_id;
            this.proxyType = config.proxy_type;
            this.proxyIp = config.proxy_ip;
            this.proxyPort = config.proxy_port;
            this.proxyUser = config.proxy_user;
            this.proxyPassword = config.proxy_password;
            this.proxyCheckLine = config.proxy_check_line;
            this.country = config.country;
            this.city = config.city;
            this.gateway = config.gateway;
            this.trafficPackageIpPolicy = config.traffic_package_ip_policy;
            this.ipDetection = config.ip_detection;
            this.enableBypass = config.enable_bypass;
            this.bypassList = config.bypass_list;
            this.proxyService = config.proxy_service;
            this.proxyDataFormatType = config.proxy_data_format_type;
            this.proxyDataTxtFormat = config.proxy_data_txt_format;
            this.proxyDataJsonFormat = config.proxy_data_json_format;
            this.proxyExtractionMethod = config.proxy_extraction_method;
            this.proxyUrl = config.proxy_url;
            this.useSystemProxy = config.use_system_proxy;
        }
    }

    resetAllAttributes(): void {
        this.proxyMode = undefined;
        this.proxyId = undefined;
        this.proxyType = undefined;
        this.proxyIp = undefined;
        this.proxyPort = undefined;
        this.proxyUser = undefined;
        this.proxyPassword = undefined;
        this.proxyCheckLine = undefined;
        this.country = undefined;
        this.city = undefined;
        this.gateway = undefined;
        this.trafficPackageIpPolicy = undefined;
        this.ipDetection = undefined;
        this.enableBypass = undefined;
        this.bypassList = undefined;
        this.proxyService = undefined;
        this.proxyDataFormatType = undefined;
        this.proxyDataTxtFormat = undefined;
        this.proxyDataJsonFormat = undefined;
        this.proxyExtractionMethod = undefined;
        this.proxyUrl = undefined;
        this.useSystemProxy = undefined;
    }

    /**
     * Set bypass list for the proxy.
     */
    setBypassList(domainList: string[] | string | null): void {
        if (domainList !== null && domainList !== undefined) {
            if (Array.isArray(domainList) && domainList.length > 0) {
                this.enableBypass = true;
                this.bypassList = domainList.join('\n');
            } else if (typeof domainList === 'string' && domainList.length > 0) {
                this.enableBypass = true;
                this.bypassList = domainList;
            } else {
                this.enableBypass = false;
                this.bypassList = '';
            }
        } else {
            this.enableBypass = false;
            this.bypassList = '';
        }
    }

    /**
     * Switch to traffic package proxy mode.
     */
    changeToTrafficPackageMode(
        proxyId: number,
        options?: {
            country?: string;
            city?: string;
            gateway?: string;
            ipDetection?: boolean;
            ipPolicy?: number;
        },
    ): this {
        this.resetAllAttributes();
        this.proxyMode = ProxyMode.TRAFFIC_PACKAGE;
        this.proxyId = proxyId;
        if (options?.country !== undefined) this.country = options.country;
        if (options?.city !== undefined) this.city = options.city;
        this.gateway = options?.gateway ?? DEFAULT_TRAFFIC_PACKAGE_GATEWAY;
        if (options?.ipDetection !== undefined) {
            this.ipDetection = options.ipDetection ? 1 : 0;
        }
        if (options?.ipPolicy !== undefined) {
            this.trafficPackageIpPolicy = options.ipPolicy;
        }
        return this;
    }

    /**
     * Switch to purchased proxy mode.
     */
    changeToPurchasedMode(proxyId: number): this {
        this.resetAllAttributes();
        this.proxyMode = ProxyMode.PURCHASED;
        this.proxyId = proxyId;
        return this;
    }

    /**
     * Switch to custom proxy mode.
     */
    changeToCustomMode(options?: {
        proxyType?: string;
        proxyIp?: string;
        proxyPort?: string | number;
        proxyUser?: string;
        proxyPassword?: string;
        proxyCheckLine?: string;
    }): this {
        this.resetAllAttributes();
        this.proxyMode = ProxyMode.CUSTOM;
        this.proxyType = options?.proxyType ?? ProxyType.DIRECT;
        if (options?.proxyIp !== undefined) this.proxyIp = options.proxyIp;
        if (options?.proxyPort !== undefined) this.proxyPort = options.proxyPort;
        if (options?.proxyUser !== undefined) this.proxyUser = options.proxyUser;
        if (options?.proxyPassword !== undefined) this.proxyPassword = options.proxyPassword;
        this.proxyCheckLine = options?.proxyCheckLine ?? DEFAULT_PROXY_CHECK_LINE;
        return this;
    }

    /**
     * Switch to URL extraction proxy mode.
     */
    changeToUrlExtractionMode(
        proxyUrl: string,
        options?: {
            formatType?: string;
            proxyType?: string;
            extractMethod?: string;
            txtMapping?: string;
            jsonMapping?: Record<string, string | null>;
            proxyCheckLine?: string;
        },
    ): this {
        this.resetAllAttributes();
        this.proxyMode = ProxyMode.EXTRACT_FROM_URL;
        this.proxyUrl = proxyUrl;
        this.proxyService = 'general';

        const formatType = options?.formatType ?? PROXY_DATA_FORMAT_TYPE_TXT;
        this.proxyDataFormatType = formatType;

        if (formatType === PROXY_DATA_FORMAT_TYPE_TXT) {
            this.proxyDataTxtFormat = options?.txtMapping ?? PROXY_DATA_TXT_FORMAT_LIST[0];
            this.proxyDataJsonFormat = undefined;
        }

        if (formatType === PROXY_DATA_FORMAT_TYPE_JSON) {
            this.proxyDataJsonFormat = options?.jsonMapping ?? { ...PROXY_DATA_JSON_FORMAT };
            this.proxyDataTxtFormat = undefined;
        }

        this.proxyType = options?.proxyType ?? ProxyType.SOCKS5;
        this.proxyExtractionMethod = options?.extractMethod ?? PROXY_EXTRACT_FROM_URL_FRESH_TYPE_WHEN_INVALID;
        this.proxyCheckLine = options?.proxyCheckLine ?? DEFAULT_PROXY_CHECK_LINE;

        return this;
    }

    /**
     * Build a JSON mapping for URL extraction mode.
     */
    static getUrlExtractionJsonMapping(options?: {
        ipKey?: string;
        portKey?: string;
        usernameKey?: string;
        passwordKey?: string;
    }): Record<string, string | null> {
        const mapping: Record<string, string | null> = {
            ip: options?.ipKey ?? 'ip',
            port: options?.portKey ?? 'port',
        };
        if (options?.usernameKey) mapping['username'] = options.usernameKey;
        if (options?.passwordKey) mapping['password'] = options.passwordKey;
        return mapping;
    }

    /**
     * Serialize to a plain object for the API, omitting undefined values.
     * Keys are in snake_case to match the API.
     */
    toDict(): IProxyConfig {
        return stripUndefined({
            proxy_mode: this.proxyMode,
            proxy_id: this.proxyId,
            proxy_type: this.proxyType,
            proxy_ip: this.proxyIp,
            proxy_port: this.proxyPort,
            proxy_user: this.proxyUser,
            proxy_password: this.proxyPassword,
            proxy_check_line: this.proxyCheckLine,
            country: this.country,
            city: this.city,
            gateway: this.gateway,
            traffic_package_ip_policy: this.trafficPackageIpPolicy,
            ip_detection: this.ipDetection,
            enable_bypass: this.enableBypass,
            bypass_list: this.bypassList,
            proxy_service: this.proxyService,
            proxy_data_format_type: this.proxyDataFormatType,
            proxy_data_txt_format: this.proxyDataTxtFormat,
            proxy_data_json_format: this.proxyDataJsonFormat,
            proxy_extraction_method: this.proxyExtractionMethod,
            proxy_url: this.proxyUrl,
            use_system_proxy: this.useSystemProxy,
        }) as IProxyConfig;
    }
}

// ─── Preference Builder ──────────────────────────────────────────────

export class Preference {
    cookiesBackup?: number;
    indexedDbBackup?: number;
    localStorageBackup?: number;
    extensionDataBackup?: number;
    labelManagement?: number;
    openUrl?: string;
    blockImage?: number;
    blockAudio?: number;
    loadProfileInfoPage?: number;
    blockPasswordPages?: number;
    blockRestorePages?: number;
    blockPopupBlocking?: number;
    showPassword?: number;
    loadBookmarks?: number;
    showBookmarksBar?: number;

    constructor(config?: IPreferenceConfig) {
        if (config) {
            this.cookiesBackup = config.cookies_backup;
            this.indexedDbBackup = config.indexed_db_backup;
            this.localStorageBackup = config.local_storage_backup;
            this.extensionDataBackup = config.extension_data_backup;
            this.labelManagement = config.label_management;
            this.openUrl = config.open_url;
            this.blockImage = config.block_image;
            this.blockAudio = config.block_audio;
            this.loadProfileInfoPage = config.load_profile_info_page;
            this.blockPasswordPages = config.block_password_pages;
            this.blockRestorePages = config.block_restore_pages;
            this.blockPopupBlocking = config.block_popup_blocking;
            this.showPassword = config.show_password;
            this.loadBookmarks = config.load_bookmarks;
            this.showBookmarksBar = config.show_bookmarks_bar;
        }
    }

    /**
     * Configure cloud backup settings.
     */
    setCloudBackup(options?: {
        saveCookies?: number;
        saveIndexedDb?: number;
        saveLocalStorage?: number;
        extensionDataBackup?: number;
    }): this {
        this.cookiesBackup = options?.saveCookies ?? 1;

        if (this.cookiesBackup === 0) {
            this.indexedDbBackup = 0;
            this.localStorageBackup = 0;
            this.extensionDataBackup = 0;
        } else {
            this.indexedDbBackup = options?.saveIndexedDb ?? 0;
            this.localStorageBackup = options?.saveLocalStorage ?? 0;
            this.extensionDataBackup = options?.extensionDataBackup ?? 0;
        }

        return this;
    }

    resetAllAttributes(): void {
        this.cookiesBackup = undefined;
        this.indexedDbBackup = undefined;
        this.localStorageBackup = undefined;
        this.extensionDataBackup = undefined;
        this.labelManagement = undefined;
        this.openUrl = undefined;
        this.blockImage = undefined;
        this.blockAudio = undefined;
        this.loadProfileInfoPage = undefined;
        this.blockPasswordPages = undefined;
        this.blockRestorePages = undefined;
        this.blockPopupBlocking = undefined;
        this.showPassword = undefined;
        this.loadBookmarks = undefined;
        this.showBookmarksBar = undefined;
    }

    toDict(): IPreferenceConfig {
        return stripUndefined({
            cookies_backup: this.cookiesBackup,
            indexed_db_backup: this.indexedDbBackup,
            local_storage_backup: this.localStorageBackup,
            extension_data_backup: this.extensionDataBackup,
            label_management: this.labelManagement,
            open_url: this.openUrl,
            block_image: this.blockImage,
            block_audio: this.blockAudio,
            load_profile_info_page: this.loadProfileInfoPage,
            block_password_pages: this.blockPasswordPages,
            block_restore_pages: this.blockRestorePages,
            block_popup_blocking: this.blockPopupBlocking,
            show_password: this.showPassword,
            load_bookmarks: this.loadBookmarks,
            show_bookmarks_bar: this.showBookmarksBar,
        }) as IPreferenceConfig;
    }
}

// ─── Fingerprint Builder ─────────────────────────────────────────────

export class Fingerprint {
    uaType?: number;
    uaInfo?: string;
    platform?: string;
    hideDebugPanel?: number;
    kernelVersion?: string;
    deviceNameSource?: number;
    deviceName?: string;
    hardwareConcurrency?: number;
    deviceMemory?: number;
    brVersion?: string;
    languageType?: number;
    language?: string;
    timezoneType?: number;
    timezone?: string;
    locationType?: number;
    location?: string;
    longitude?: number;
    latitude?: number;
    accuracy?: number;
    resolvingPowerType?: number;
    resolvingPower?: string;
    fontsType?: number;
    fonts?: string;
    webrtc?: number;
    webglDataType?: number;
    webglImage?: number;
    webglFactory?: string;
    webglInfo?: string;
    webgpuDataType?: number;
    javascriptMemoryType?: number;
    canvasType?: number;
    audioContext?: number;
    mediaEquipment?: number;
    clientRects?: number;
    speechVoices?: number;
    productType?: number;
    track?: number;
    allowScanPorts?: number;
    allowScanPortsContent?: string;
    cloudflareChallengeBypass?: number;

    constructor(config?: IFingerprintConfig) {
        if (config) {
            this.uaType = config.ua_type;
            this.uaInfo = config.ua_info;
            this.platform = config.platform;
            this.hideDebugPanel = config.hide_debug_panel;
            this.kernelVersion = config.kernel_version;
            this.deviceNameSource = config.device_name_source;
            this.deviceName = config.device_name;
            this.hardwareConcurrency = config.hardware_concurrency;
            this.deviceMemory = config.device_memory;
            this.brVersion = config.br_version;
            this.languageType = config.language_type;
            this.language = config.language;
            this.timezoneType = config.timezone_type;
            this.timezone = config.timezone;
            this.locationType = config.location_type;
            this.location = config.location;
            this.longitude = config.longitude;
            this.latitude = config.latitude;
            this.accuracy = config.accuracy;
            this.resolvingPowerType = config.resolving_power_type;
            this.resolvingPower = config.resolving_power;
            this.fontsType = config.fonts_type;
            this.fonts = config.fonts;
            this.webrtc = config.webrtc;
            this.webglDataType = config.webgl_data_type;
            this.webglImage = config.webgl_image;
            this.webglFactory = config.webgl_factory;
            this.webglInfo = config.webgl_info;
            this.webgpuDataType = config.webgpu_data_type;
            this.javascriptMemoryType = config.javascript_memory_type;
            this.canvasType = config.canvas_type;
            this.audioContext = config.audio_context;
            this.mediaEquipment = config.media_equipment;
            this.clientRects = config.client_rects;
            this.speechVoices = config.speech_voices;
            this.productType = config.product_type;
            this.track = config.track;
            this.allowScanPorts = config.allow_scan_ports;
            this.allowScanPortsContent = config.allow_scan_ports_content;
            this.cloudflareChallengeBypass = config.cloudflare_challenge_bypassing;
        }
    }

    resetAllAttributes(): void {
        this.uaType = undefined;
        this.uaInfo = undefined;
        this.platform = undefined;
        this.hideDebugPanel = undefined;
        this.kernelVersion = undefined;
        this.deviceNameSource = undefined;
        this.deviceName = undefined;
        this.hardwareConcurrency = undefined;
        this.deviceMemory = undefined;
        this.brVersion = undefined;
        this.languageType = undefined;
        this.language = undefined;
        this.timezoneType = undefined;
        this.timezone = undefined;
        this.locationType = undefined;
        this.location = undefined;
        this.longitude = undefined;
        this.latitude = undefined;
        this.accuracy = undefined;
        this.resolvingPowerType = undefined;
        this.resolvingPower = undefined;
        this.fontsType = undefined;
        this.fonts = undefined;
        this.webrtc = undefined;
        this.webglDataType = undefined;
        this.webglImage = undefined;
        this.webglFactory = undefined;
        this.webglInfo = undefined;
        this.webgpuDataType = undefined;
        this.javascriptMemoryType = undefined;
        this.canvasType = undefined;
        this.audioContext = undefined;
        this.mediaEquipment = undefined;
        this.clientRects = undefined;
        this.speechVoices = undefined;
        this.productType = undefined;
        this.track = undefined;
        this.allowScanPorts = undefined;
        this.allowScanPortsContent = undefined;
        this.cloudflareChallengeBypass = undefined;
    }

    /**
     * Set a custom device name.
     */
    setDeviceName(name: string): this {
        this.deviceName = name;
        this.deviceNameSource = DeviceNameSource.CUSTOM;
        return this;
    }

    toDict(): IFingerprintConfig {
        return stripUndefined({
            ua_type: this.uaType,
            ua_info: this.uaInfo,
            platform: this.platform,
            hide_debug_panel: this.hideDebugPanel,
            kernel_version: this.kernelVersion,
            device_name_source: this.deviceNameSource,
            device_name: this.deviceName,
            hardware_concurrency: this.hardwareConcurrency,
            device_memory: this.deviceMemory,
            br_version: this.brVersion,
            language_type: this.languageType,
            language: this.language,
            timezone_type: this.timezoneType,
            timezone: this.timezone,
            location_type: this.locationType,
            location: this.location,
            longitude: this.longitude,
            latitude: this.latitude,
            accuracy: this.accuracy,
            resolving_power_type: this.resolvingPowerType,
            resolving_power: this.resolvingPower,
            fonts_type: this.fontsType,
            fonts: this.fonts,
            webrtc: this.webrtc,
            webgl_data_type: this.webglDataType,
            webgl_image: this.webglImage,
            webgl_factory: this.webglFactory,
            webgl_info: this.webglInfo,
            webgpu_data_type: this.webgpuDataType,
            javascript_memory_type: this.javascriptMemoryType,
            canvas_type: this.canvasType,
            audio_context: this.audioContext,
            media_equipment: this.mediaEquipment,
            client_rects: this.clientRects,
            speech_voices: this.speechVoices,
            product_type: this.productType,
            track: this.track,
            allow_scan_ports: this.allowScanPorts,
            allow_scan_ports_content: this.allowScanPortsContent,
            cloudflare_challenge_bypassing: this.cloudflareChallengeBypass,
        }) as IFingerprintConfig;
    }
}

// ─── Profile Builder ─────────────────────────────────────────────────

export class Profile {
    profileId?: number;
    newProfileId?: number;
    siteId?: number;
    siteUrl?: string;
    color?: string;
    name?: string;
    note?: string;
    groupId?: number;
    tag?: string | string[];
    username?: string;
    password?: string;
    tfaSecret?: string;
    cookie?: string;
    proxyConfig?: Proxy;
    fingerprintConfig?: Fingerprint;
    preferenceConfig?: Preference;

    constructor(config?: IProfileConfig) {
        if (config) {
            this.profileId = config.profile_id;
            this.newProfileId = config.new_profile_id;
            this.siteId = config.site_id;
            this.siteUrl = config.site_url;
            this.color = config.color;
            this.name = config.name;
            this.note = config.note;
            this.groupId = config.group_id;
            this.tag = config.tag;
            this.username = config.username;
            this.password = config.password;
            this.tfaSecret = config.tfa_secret;
            this.cookie = config.cookie;
            if (config.proxy_config) {
                this.proxyConfig = new Proxy(config.proxy_config);
            }
            if (config.preference_config) {
                this.preferenceConfig = new Preference(config.preference_config);
            }
            if (config.fingerprint_config) {
                this.fingerprintConfig = new Fingerprint(config.fingerprint_config);
            }
        }
    }

    resetAllAttributes(): void {
        this.profileId = undefined;
        this.newProfileId = undefined;
        this.siteId = undefined;
        this.siteUrl = undefined;
        this.color = undefined;
        this.name = undefined;
        this.note = undefined;
        this.groupId = undefined;
        this.tag = undefined;
        this.username = undefined;
        this.password = undefined;
        this.tfaSecret = undefined;
        this.cookie = undefined;
        this.proxyConfig = undefined;
        this.fingerprintConfig = undefined;
        this.preferenceConfig = undefined;
    }

    /**
     * Randomly pick a color from the official list or generate a random hex color.
     */
    randomColor(source: 'list' | 'random' = 'list'): this {
        if (source === 'list') {
            const idx = Math.floor(Math.random() * DEFAULT_PROFILE_COLOR_LIST.length);
            this.color = DEFAULT_PROFILE_COLOR_LIST[idx];
        } else {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            this.color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
        }
        return this;
    }

    /**
     * Set a custom start page URL.
     */
    setCustomPage(url: string): this {
        this.siteId = DEFAULT_SITE_ID_CUSTOM_PAGE;
        this.siteUrl = url;
        return this;
    }

    /**
     * Set a blank start page.
     */
    setBlankPage(): this {
        this.siteId = DEFAULT_SITE_ID_BLANK_PAGE;
        this.siteUrl = undefined;
        return this;
    }

    setProxyConfig(config: IProxyConfig): this {
        this.proxyConfig = new Proxy(config);
        return this;
    }

    setPreferenceConfig(config: IPreferenceConfig): this {
        this.preferenceConfig = new Preference(config);
        return this;
    }

    setFingerprintConfig(config: IFingerprintConfig): this {
        this.fingerprintConfig = new Fingerprint(config);
        return this;
    }

    /**
     * Serialize to a plain object for the API, omitting undefined values.
     */
    toDict(): Record<string, unknown> {
        const d: Record<string, unknown> = {};

        if (this.profileId !== undefined) d['profile_id'] = this.profileId;
        if (this.newProfileId !== undefined) d['new_profile_id'] = this.newProfileId;
        if (this.siteId !== undefined) d['site_id'] = this.siteId;
        if (this.siteUrl !== undefined) d['site_url'] = this.siteUrl;
        if (this.color !== undefined) d['color'] = this.color;
        if (this.name !== undefined) d['name'] = this.name;
        if (this.note !== undefined) d['note'] = this.note;
        if (this.groupId !== undefined) d['group_id'] = this.groupId;
        if (this.tag !== undefined) d['tag'] = this.tag;
        if (this.username !== undefined) d['username'] = this.username;
        if (this.password !== undefined) d['password'] = this.password;
        if (this.tfaSecret !== undefined) d['tfa_secret'] = this.tfaSecret;
        if (this.cookie !== undefined) d['cookie'] = this.cookie;
        if (this.proxyConfig !== undefined) d['proxy_config'] = this.proxyConfig.toDict();
        if (this.fingerprintConfig !== undefined) d['fingerprint_config'] = this.fingerprintConfig.toDict();
        if (this.preferenceConfig !== undefined) d['preference_config'] = this.preferenceConfig.toDict();

        return d;
    }
}
