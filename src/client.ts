import { Action, DEFAULT_API_TARGET, DEFAULT_API_PORT, ProxyMode, ProxyType, DEFAULT_DATA_PACKAGE_GATEWAY, DEFAULT_PROXY_CHECK_LINE, TRANSFER_PROXY_MODE_SHARING, TRANSFER_PROXY_MODE_TRANSFER, TRANSFER_RECORD_LIST_TYPE_TRANSFER, DEFAULT_SITE_ID_BLANK_PAGE } from './consts.js';
import { getApiResponse, setShowRequestLog } from './utils.js';
import { Profile, Proxy, Fingerprint } from './entities.js';

/**
 * Result returned when opening a profile.
 */
export interface OpenProfileResult {
    webdriver: string;
    debugging_address: string;
    [key: string]: unknown;
}

/**
 * Options for arranging opened profiles in a tile layout.
 */
export interface ArrangeTileOptions {
    screen?: number;
    layout?: number;
    adaptive?: number;
    startingPositionX?: number;
    startingPositionY?: number;
    profileSizeWidth?: number;
    profileSizeHeight?: number;
    profileSpacingHorizontal?: number;
    profileSpacingVertical?: number;
    profileDeviationX?: number;
    profileDeviationY?: number;
    perLineNumberOfProfiles?: number;
}

/**
 * Client for ixBrowser Local API V2.0.
 *
 * All methods are async and throw typed errors on failure.
 *
 * @example
 * ```ts
 * const client = new IXBrowserClient();
 * const profiles = await client.getProfileList();
 * console.log(profiles);
 * ```
 */
export class IXBrowserClient {
    private readonly baseUrl: string;

    /** Total count from the most recent paginated request. */
    public total: number | null = null;

    private _showRequestLog = false;

    constructor(target: string = DEFAULT_API_TARGET, port: number = DEFAULT_API_PORT) {
        this.baseUrl = `http://${target}:${port}/api/v2/`;
    }

    get showRequestLog(): boolean {
        return this._showRequestLog;
    }

    set showRequestLog(value: boolean) {
        this._showRequestLog = value;
        setShowRequestLog(value);
    }

    // ─── Profile List ────────────────────────────────────────────────────

    /**
     * Get profile list with optional filtering and pagination.
     */
    async getProfileList(options?: {
        keyword?: string;
        groupId?: number;
        page?: number;
        limit?: number;
        tagId?: number;
        profileId?: number;
    }): Promise<unknown[]> {
        const url = this.baseUrl + Action.PROFILE_LIST;
        const params: Record<string, unknown> = {};

        const profileId = options?.profileId ?? 0;

        if (profileId === 0) {
            params['page'] = options?.page ?? 1;
            params['limit'] = options?.limit ?? 10;

            const groupId = options?.groupId ?? 0;
            if (groupId > 0) params['group_id'] = groupId;

            const tagId = options?.tagId ?? 0;
            if (tagId > 0) params['tag_id'] = tagId;

            if (options?.keyword) params['name'] = options.keyword;
        } else {
            params['profile_id'] = profileId;
        }

        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    /**
     * Get list of currently opened profiles.
     */
    async getOpenedProfileList(): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_OPENED_LIST;
        return getApiResponse(url, {});
    }

    /**
     * Get list of natively opened profiles.
     */
    async getNativeOpenedProfileList(): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_NATIVE_OPENED_LIST;
        return getApiResponse(url, {});
    }

    // ─── Profile Open / Close ────────────────────────────────────────────

    /**
     * Open a browser profile.
     */
    async openProfile(
        profileId: number,
        options?: {
            loadExtensions?: boolean;
            loadProfileInfoPage?: boolean;
            cookiesBackup?: boolean;
            cookie?: string;
            disableExtensionWelcomePage?: boolean;
            startupArgs?: string[];
        },
    ): Promise<OpenProfileResult> {
        const url = this.baseUrl + Action.PROFILE_OPEN;
        const params: Record<string, unknown> = {
            profile_id: profileId,
            load_extensions: options?.loadExtensions ?? true,
            load_profile_info_page: options?.loadProfileInfoPage ?? false,
            cookies_backup: options?.cookiesBackup ?? true,
        };

        if (options?.cookie !== undefined) {
            params['cookie'] = options.cookie;
        }

        const disableWelcome = options?.disableExtensionWelcomePage ?? true;
        const args = [...(options?.startupArgs ?? [])];
        if (disableWelcome && !args.includes('--disable-extension-welcome-page')) {
            args.push('--disable-extension-welcome-page');
        }
        params['args'] = args;

        return (await getApiResponse(url, params)) as OpenProfileResult;
    }

    /**
     * Open a profile with a randomized browser fingerprint.
     */
    async openProfileWithRandomFingerprint(
        profileId: number,
        options?: {
            loadExtensions?: boolean;
            loadProfileInfoPage?: boolean;
            cookie?: string;
            disableExtensionWelcomePage?: boolean;
            startupArgs?: string[];
            proxyConfig?: Proxy;
            fingerprintConfig?: Fingerprint;
        },
    ): Promise<OpenProfileResult> {
        const url = this.baseUrl + Action.PROFILE_OPEN_WITH_FINGERPRINT;
        const params: Record<string, unknown> = {
            profile_id: profileId,
            load_extensions: options?.loadExtensions ?? true,
            load_profile_info_page: options?.loadProfileInfoPage ?? false,
        };

        if (options?.cookie !== undefined) {
            params['cookie'] = options.cookie;
        }

        const disableWelcome = options?.disableExtensionWelcomePage ?? true;
        const args = [...(options?.startupArgs ?? [])];
        if (disableWelcome && !args.includes('--disable-extension-welcome-page')) {
            args.push('--disable-extension-welcome-page');
        }
        params['args'] = args;

        if (options?.proxyConfig) {
            params['proxy_config'] = options.proxyConfig.toDict();
        }
        if (options?.fingerprintConfig) {
            params['fingerprint_config'] = options.fingerprintConfig.toDict();
        }

        return (await getApiResponse(url, params)) as OpenProfileResult;
    }

    /**
     * Arrange opened profiles in a tile layout.
     */
    async arrangeTileOpenedProfile(options?: ArrangeTileOptions): Promise<true> {
        const url = this.baseUrl + Action.PROFILE_OPENED_LIST_ARRANGE_TILE;
        const params: Record<string, unknown> = {};

        if (options?.screen !== undefined) params['screen'] = options.screen;
        if (options?.layout !== undefined) params['layout'] = options.layout;
        if (options?.adaptive !== undefined) params['adaptive'] = options.adaptive;
        if (options?.startingPositionX !== undefined) params['starting_position_x'] = options.startingPositionX;
        if (options?.startingPositionY !== undefined) params['starting_position_y'] = options.startingPositionY;
        if (options?.profileSizeWidth !== undefined) params['profile_size_width'] = options.profileSizeWidth;
        if (options?.profileSizeHeight !== undefined) params['profile_size_hight'] = options.profileSizeHeight;
        if (options?.profileSpacingHorizontal !== undefined) params['profile_spacing_horizontal'] = options.profileSpacingHorizontal;
        if (options?.profileSpacingVertical !== undefined) params['profile_spacing_vertical'] = options.profileSpacingVertical;
        if (options?.profileDeviationX !== undefined) params['profile_deviaton_x'] = options.profileDeviationX;
        if (options?.profileDeviationY !== undefined) params['profile_deviaton_y'] = options.profileDeviationY;
        if (options?.perLineNumberOfProfiles !== undefined) params['per_line_number_of_profiles'] = options.perLineNumberOfProfiles;

        await getApiResponse(url, params);
        return true;
    }

    /**
     * Close a single browser profile.
     */
    async closeProfile(profileId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_CLOSE;
        return getApiResponse(url, { profile_id: profileId });
    }

    /**
     * Close multiple browser profiles at once.
     */
    async closeProfileInBatches(profileIds: number[]): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_CLOSE_IN_BATCHES;
        return getApiResponse(url, { profile_id: profileIds });
    }

    // ─── Profile CRUD ────────────────────────────────────────────────────

    /**
     * Create a new browser profile.
     */
    async createProfile(profile: Profile): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_CREATE;
        return getApiResponse(url, profile.toDict());
    }

    /**
     * Create a profile by copying an existing one.
     */
    async createProfileByCopying(
        profileId: number,
        options?: {
            name?: string;
            groupId?: number;
            siteId?: number;
            siteUrl?: string;
        },
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_COPY;
        const params: Record<string, unknown> = { profile_id: profileId };

        if (options?.name !== undefined) params['name'] = options.name;
        if (options?.groupId !== undefined) params['group_id'] = options.groupId;

        if (options?.siteId !== undefined) {
            params['site_id'] = options.siteId;
            // If blank page, clear site_url
            if (options.siteId === DEFAULT_SITE_ID_BLANK_PAGE) {
                // don't send site_url
            } else if (options?.siteUrl !== undefined) {
                params['site_url'] = options.siteUrl;
            }
        } else if (options?.siteUrl !== undefined) {
            params['site_url'] = options.siteUrl;
        }

        return getApiResponse(url, params);
    }

    /**
     * Update an existing browser profile.
     */
    async updateProfile(profile: Profile): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE;
        return getApiResponse(url, profile.toDict());
    }

    /**
     * Delete a browser profile (moves to recycle bin).
     */
    async deleteProfile(profileId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_DELETE;
        return getApiResponse(url, { profile_id: profileId });
    }

    /**
     * Empty all profiles in the recycle bin.
     */
    async emptyRecycleBin(): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_EMPTY_RECYCLE_BIN;
        return getApiResponse(url, {});
    }

    // ─── Profile Proxy Update ────────────────────────────────────────────

    /**
     * Update a profile to use traffic package proxy mode.
     */
    async updateProfileToTrafficPackageMode(
        profileId: number,
        proxyId: number,
        options?: { country?: string; city?: string; gateway?: string },
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE_PROXY_TRAFFIC_PACKAGE;
        const proxyInfo: Record<string, unknown> = {
            proxy_mode: ProxyMode.TRAFFIC_PACKAGE,
            proxy_id: proxyId,
        };
        if (options?.country !== undefined) proxyInfo['country'] = options.country;
        if (options?.city !== undefined) proxyInfo['city'] = options.city;
        proxyInfo['gateway'] = options?.gateway ?? DEFAULT_DATA_PACKAGE_GATEWAY;

        return getApiResponse(url, { profile_id: profileId, proxy_info: proxyInfo });
    }

    /**
     * Update a profile to use purchased proxy mode.
     */
    async updateProfileToPurchasedProxyMode(profileId: number, proxyId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE_PROXY_PURCHASED;
        return getApiResponse(url, {
            profile_id: profileId,
            proxy_info: {
                proxy_mode: ProxyMode.PURCHASED,
                proxy_id: proxyId,
            },
        });
    }

    /**
     * Update a profile to use custom proxy mode.
     */
    async updateProfileToCustomProxyMode(
        profileId: number,
        options?: {
            proxyType?: string;
            proxyIp?: string;
            proxyPort?: string | number;
            proxyUser?: string;
            proxyPassword?: string;
            proxyCheckLine?: string;
        },
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE_PROXY_CUSTOM;
        const proxyInfo: Record<string, unknown> = {
            proxy_mode: ProxyMode.CUSTOM,
            proxy_type: options?.proxyType ?? ProxyType.DIRECT,
        };
        if (options?.proxyIp !== undefined) proxyInfo['proxy_ip'] = options.proxyIp;
        if (options?.proxyPort !== undefined) proxyInfo['proxy_port'] = options.proxyPort;
        if (options?.proxyUser !== undefined) proxyInfo['proxy_user'] = options.proxyUser;
        if (options?.proxyPassword !== undefined) proxyInfo['proxy_password'] = options.proxyPassword;
        proxyInfo['proxy_check_line'] = options?.proxyCheckLine ?? DEFAULT_PROXY_CHECK_LINE;

        return getApiResponse(url, { profile_id: profileId, proxy_info: proxyInfo });
    }

    // ─── Profile Fingerprint ─────────────────────────────────────────────

    /**
     * Randomize the fingerprint of a profile.
     */
    async randomProfileFingerprint(profileId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_RANDOM_FINGERPRINT;
        return getApiResponse(url, { profile_id: profileId });
    }

    // ─── Profile Transfer ────────────────────────────────────────────────

    /**
     * Create a transfer code for a profile.
     */
    async createProfileTransferCode(
        profileId: number,
        loginPassword: string,
        options?: {
            transferNote?: boolean;
            transferProxy?: boolean;
            transferProxyMode?: number;
        },
    ): Promise<string | unknown> {
        const url = this.baseUrl + Action.PROFILE_TRANSFER_CODE_CREATE;
        const params: Record<string, unknown> = {
            profile_id: profileId,
            password: loginPassword,
        };

        if (options?.transferNote !== undefined) {
            params['transfer_note'] = options.transferNote ? 1 : 0;
        }
        if (options?.transferProxy !== undefined) {
            params['transfer_proxy'] = options.transferProxy ? 1 : 0;
            if (options.transferProxy && options.transferProxyMode !== undefined) {
                params['transfer_proxy_mode'] =
                    options.transferProxyMode === TRANSFER_PROXY_MODE_TRANSFER
                        ? TRANSFER_PROXY_MODE_TRANSFER
                        : TRANSFER_PROXY_MODE_SHARING;
            }
        }

        const result = (await getApiResponse(url, params)) as Record<string, unknown>;
        if ('transfer_code' in result) {
            return result['transfer_code'] as string;
        }
        return result;
    }

    /**
     * Cancel a transfer code for a profile.
     */
    async cancelProfileTransferCode(profileId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_TRANSFER_CANCEL;
        return getApiResponse(url, { profile_id: profileId });
    }

    /**
     * Import a profile via transfer code.
     */
    async importProfileViaTransferCode(
        transferCode: string,
        proxyConfig?: Proxy,
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_TRANSFER_CODE_IMPORT;
        const params: Record<string, unknown> = { transfer_code: transferCode };
        if (proxyConfig) {
            params['proxy_config'] = proxyConfig.toDict();
        }
        return getApiResponse(url, params);
    }

    /**
     * Get profile transfer record list.
     */
    async getProfileTransferRecordList(options?: {
        keyword?: string;
        recordType?: number;
        page?: number;
        limit?: number;
    }): Promise<unknown[]> {
        const url = this.baseUrl + Action.PROFILE_TRANSFER_RECORD_LIST;
        const params: Record<string, unknown> = {
            page: options?.page ?? 1,
            limit: options?.limit ?? 10,
        };

        const recordType = options?.recordType ?? TRANSFER_RECORD_LIST_TYPE_TRANSFER;
        if (recordType > 0) params['type'] = recordType;
        if (options?.keyword) params['title'] = options.keyword;

        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    // ─── Profile Groups (batch) ──────────────────────────────────────────

    /**
     * Update profile groups in batches.
     */
    async updateProfileGroupsInBatches(
        profileId: number | number[],
        groupId: number,
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE_GROUPS_IN_BATCHES;
        const ids = Array.isArray(profileId) ? profileId : [profileId];
        return getApiResponse(url, { profile_id: ids, group_id: groupId });
    }

    // ─── Profile Cache / Cookie ──────────────────────────────────────────

    /**
     * Clear cache for one or more profiles.
     */
    async clearProfileCache(profileId: number | number[]): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_CLEAR_CACHE;
        const ids = Array.isArray(profileId) ? profileId : [profileId];
        return getApiResponse(url, { profile_id: ids });
    }

    /**
     * Clear cache and cookies for one or more profiles.
     */
    async clearProfileCacheAndCookies(profileId: number | number[]): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_CLEAR_CACHE_AND_COOKIES;
        const ids = Array.isArray(profileId) ? profileId : [profileId];
        return getApiResponse(url, { profile_id: ids });
    }

    /**
     * Get cookies for a profile.
     */
    async getProfileCookie(profileId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_GET_COOKIES;
        return getApiResponse(url, { profile_id: profileId });
    }

    /**
     * Update cookies for a profile.
     */
    async updateProfileCookie(profileId: number, cookie: string | unknown[] | null): Promise<unknown> {
        const url = this.baseUrl + Action.PROFILE_UPDATE_COOKIES;
        const params: Record<string, unknown> = { profile_id: profileId };

        if (cookie === null || cookie === undefined) {
            params['cookie'] = '';
        } else if (typeof cookie === 'string') {
            params['cookie'] = cookie;
        } else {
            params['cookie'] = JSON.stringify(cookie);
        }

        return getApiResponse(url, params);
    }

    // ─── Groups ──────────────────────────────────────────────────────────

    /**
     * Get group list with pagination.
     */
    async getGroupList(options?: { page?: number; limit?: number }): Promise<unknown[]> {
        const url = this.baseUrl + Action.GROUP_LIST;
        const params: Record<string, unknown> = {
            page: options?.page ?? 1,
            limit: options?.limit ?? 100,
        };
        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    /**
     * Create a new group.
     */
    async createGroup(name: string, sort: number = 0): Promise<unknown> {
        const url = this.baseUrl + Action.GROUP_CREATE;
        return getApiResponse(url, { title: name, sort });
    }

    /**
     * Update an existing group.
     */
    async updateGroup(groupId: number, name: string, sort?: number): Promise<unknown> {
        const url = this.baseUrl + Action.GROUP_UPDATE;
        const params: Record<string, unknown> = { id: groupId, title: name };
        if (sort !== undefined) params['sort'] = sort;
        return getApiResponse(url, params);
    }

    /**
     * Delete a group.
     */
    async deleteGroup(groupId: number): Promise<unknown> {
        const url = this.baseUrl + Action.GROUP_DELETE;
        return getApiResponse(url, { id: groupId });
    }

    // ─── Traffic Packages ────────────────────────────────────────────────

    /**
     * Get traffic package list.
     */
    async getTrafficPackageList(): Promise<unknown[]> {
        const url = this.baseUrl + Action.TRAFFIC_PACKAGE_LIST;
        const result = (await getApiResponse(url, { page: 1, limit: 100 })) as {
            total: number;
            data: unknown[];
        };
        this.total = result.total;
        return result.data;
    }

    // ─── Proxies ─────────────────────────────────────────────────────────

    /**
     * Get proxy list.
     * @param mode 0=All, 1=Custom Proxy, 2=Purchased Proxy
     */
    async getProxyList(options?: {
        mode?: number;
        tagId?: number;
        page?: number;
        limit?: number;
    }): Promise<unknown[]> {
        const url = this.baseUrl + Action.PROXY_LIST;
        const params: Record<string, unknown> = {
            page: options?.page ?? 1,
            limit: options?.limit ?? 10,
        };
        const mode = options?.mode ?? 0;
        if (mode > 0) params['type'] = mode;
        if (options?.tagId !== undefined) params['tag_id'] = options.tagId;

        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    /**
     * Create a custom proxy.
     */
    async createProxy(
        proxyType: string,
        proxyIp: string,
        proxyPort: string | number,
        options?: {
            proxyUser?: string;
            proxyPassword?: string;
            note?: string;
            tag?: string[];
        },
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_CREATE;
        const params: Record<string, unknown> = {
            proxy_type: proxyType,
            proxy_ip: proxyIp,
            proxy_port: proxyPort,
        };
        if (options?.proxyUser !== undefined) params['proxy_user'] = options.proxyUser;
        if (options?.proxyPassword !== undefined) params['proxy_password'] = options.proxyPassword;
        if (options?.note !== undefined) params['note'] = options.note;
        if (options?.tag !== undefined) params['tag'] = options.tag;
        return getApiResponse(url, params);
    }

    /**
     * Update an existing proxy.
     */
    async updateProxy(
        proxyId: number,
        options?: {
            proxyType?: string;
            proxyIp?: string;
            proxyPort?: string | number;
            proxyUser?: string;
            proxyPassword?: string;
            note?: string;
            tag?: string[];
        },
    ): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_UPDATE;
        const params: Record<string, unknown> = { id: proxyId };
        if (options?.proxyType !== undefined) params['proxy_type'] = options.proxyType;
        if (options?.proxyIp !== undefined) params['proxy_ip'] = options.proxyIp;
        if (options?.proxyPort !== undefined) params['proxy_port'] = options.proxyPort;
        if (options?.proxyUser !== undefined) params['proxy_user'] = options.proxyUser;
        if (options?.proxyPassword !== undefined) params['proxy_password'] = options.proxyPassword;
        if (options?.note !== undefined) params['note'] = options.note;
        if (options?.tag !== undefined) params['tag'] = options.tag;
        return getApiResponse(url, params);
    }

    /**
     * Delete a proxy.
     */
    async deleteProxy(proxyId: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_DELETE;
        return getApiResponse(url, { id: proxyId });
    }

    // ─── Proxy Tags ──────────────────────────────────────────────────────

    /**
     * Get proxy tag list.
     */
    async getProxyTagList(options?: {
        name?: string;
        page?: number;
        limit?: number;
    }): Promise<unknown[]> {
        const url = this.baseUrl + Action.PROXY_TAG_LIST;
        const params: Record<string, unknown> = {
            page: options?.page ?? 1,
            limit: options?.limit ?? 100,
        };
        if (options?.name !== undefined) params['title'] = options.name;

        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    /**
     * Create a proxy tag.
     */
    async createProxyTag(name: string): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_TAG_CREATE;
        return getApiResponse(url, { title: name });
    }

    /**
     * Update a proxy tag.
     */
    async updateProxyTag(id: number, name: string): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_TAG_UPDATE;
        return getApiResponse(url, { id, title: name });
    }

    /**
     * Delete a proxy tag.
     */
    async deleteProxyTag(id: number): Promise<unknown> {
        const url = this.baseUrl + Action.PROXY_TAG_DELETE;
        return getApiResponse(url, { id });
    }

    // ─── Tags ────────────────────────────────────────────────────────────

    /**
     * Get tag list with pagination.
     */
    async getTagList(options?: { page?: number; limit?: number }): Promise<unknown[]> {
        const url = this.baseUrl + Action.TAG_LIST;
        const params: Record<string, unknown> = {
            page: options?.page ?? 1,
            limit: options?.limit ?? 100,
        };
        const result = (await getApiResponse(url, params)) as { total: number; data: unknown[] };
        this.total = result.total;
        return result.data;
    }

    /**
     * Create a tag.
     */
    async createTag(name: string): Promise<unknown> {
        const url = this.baseUrl + Action.TAG_CREATE;
        return getApiResponse(url, { title: name });
    }

    /**
     * Update a tag.
     */
    async updateTag(tagId: number, name: string, sort?: number): Promise<unknown> {
        const url = this.baseUrl + Action.TAG_UPDATE;
        const params: Record<string, unknown> = { id: tagId, title: name };
        if (sort !== undefined) params['sort'] = sort;
        return getApiResponse(url, params);
    }

    /**
     * Delete a tag.
     */
    async deleteTag(tagId: number): Promise<unknown> {
        const url = this.baseUrl + Action.TAG_DELETE;
        return getApiResponse(url, { id: tagId });
    }

    // ─── Gateways ────────────────────────────────────────────────────────

    /**
     * Get gateway list.
     */
    async getGatewayList(): Promise<unknown> {
        const url = this.baseUrl + Action.GATEWAY_LIST;
        return getApiResponse(url, {});
    }

    /**
     * Switch to a different gateway.
     */
    async switchGateway(gatewayId: number): Promise<true> {
        const url = this.baseUrl + Action.GATEWAY_SWITCH;
        await getApiResponse(url, { id: gatewayId });
        return true;
    }
}
