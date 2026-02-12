import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { IXBrowserError, UnexpectedError, HttpError, ResponseError } from '../errors.js';
import { Profile, Proxy, Preference, Fingerprint } from '../entities.js';
import { IXBrowserClient } from '../client.js';
import {
    ProxyMode,
    ProxyType,
    DEFAULT_PROFILE_COLOR_LIST,
    DEFAULT_PROXY_CHECK_LINE,
    DeviceNameSource,
    DEFAULT_TRAFFIC_PACKAGE_GATEWAY,
} from '../consts.js';

// ─── Error Tests ─────────────────────────────────────────────────────

describe('Errors', () => {
    it('UnexpectedError has code 1', () => {
        const err = new UnexpectedError('test msg');
        assert.equal(err.code, 1);
        assert.equal(err.message, 'test msg');
        assert.ok(err instanceof IXBrowserError);
        assert.ok(err instanceof Error);
    });

    it('HttpError stores status code', () => {
        const err = new HttpError(500);
        assert.equal(err.code, 500);
        assert.ok(err.message.includes('500'));
    });

    it('ResponseError stores code and message', () => {
        const err = new ResponseError(1001, 'Profile not found');
        assert.equal(err.code, 1001);
        assert.equal(err.message, 'Profile not found');
    });
});

// ─── Proxy Entity Tests ─────────────────────────────────────────────

describe('Proxy', () => {
    it('constructs from IProxyConfig', () => {
        const proxy = new Proxy({
            proxy_mode: ProxyMode.CUSTOM,
            proxy_type: ProxyType.SOCKS5,
            proxy_ip: '1.2.3.4',
            proxy_port: 8080,
        });
        assert.equal(proxy.proxyMode, ProxyMode.CUSTOM);
        assert.equal(proxy.proxyType, ProxyType.SOCKS5);
        assert.equal(proxy.proxyIp, '1.2.3.4');
        assert.equal(proxy.proxyPort, 8080);
    });

    it('changeToCustomMode resets and sets fields', () => {
        const proxy = new Proxy();
        proxy.proxyId = 999; // should be cleared
        proxy.changeToCustomMode({
            proxyType: ProxyType.HTTP,
            proxyIp: '10.0.0.1',
            proxyPort: '3128',
        });
        assert.equal(proxy.proxyMode, ProxyMode.CUSTOM);
        assert.equal(proxy.proxyType, ProxyType.HTTP);
        assert.equal(proxy.proxyIp, '10.0.0.1');
        assert.equal(proxy.proxyPort, '3128');
        assert.equal(proxy.proxyCheckLine, DEFAULT_PROXY_CHECK_LINE);
        assert.equal(proxy.proxyId, undefined);
    });

    it('changeToPurchasedMode resets and sets fields', () => {
        const proxy = new Proxy();
        proxy.proxyIp = 'old';
        proxy.changeToPurchasedMode(42);
        assert.equal(proxy.proxyMode, ProxyMode.PURCHASED);
        assert.equal(proxy.proxyId, 42);
        assert.equal(proxy.proxyIp, undefined);
    });

    it('changeToTrafficPackageMode resets and sets fields', () => {
        const proxy = new Proxy();
        proxy.changeToTrafficPackageMode(10, { country: 'us', city: 'Ada' });
        assert.equal(proxy.proxyMode, ProxyMode.TRAFFIC_PACKAGE);
        assert.equal(proxy.proxyId, 10);
        assert.equal(proxy.country, 'us');
        assert.equal(proxy.city, 'Ada');
        assert.equal(proxy.gateway, DEFAULT_TRAFFIC_PACKAGE_GATEWAY);
    });

    it('toDict produces snake_case keys', () => {
        const proxy = new Proxy();
        proxy.changeToCustomMode({ proxyType: ProxyType.DIRECT });
        const dict = proxy.toDict();
        assert.equal(dict.proxy_mode, ProxyMode.CUSTOM);
        assert.equal(dict.proxy_type, ProxyType.DIRECT);
        assert.equal(dict.proxy_check_line, DEFAULT_PROXY_CHECK_LINE);
        assert.equal(dict.proxy_id, undefined); // undefined keys stripped
    });

    it('setBypassList with array', () => {
        const proxy = new Proxy();
        proxy.setBypassList(['google.com', 'example.com']);
        assert.equal(proxy.enableBypass, true);
        assert.equal(proxy.bypassList, 'google.com\nexample.com');
    });

    it('setBypassList with null disables', () => {
        const proxy = new Proxy();
        proxy.setBypassList(null);
        assert.equal(proxy.enableBypass, false);
        assert.equal(proxy.bypassList, '');
    });

    it('getUrlExtractionJsonMapping', () => {
        const mapping = Proxy.getUrlExtractionJsonMapping({
            ipKey: 'addr',
            portKey: 'p',
            usernameKey: 'u',
        });
        assert.deepEqual(mapping, { ip: 'addr', port: 'p', username: 'u' });
    });
});

// ─── Preference Entity Tests ────────────────────────────────────────

describe('Preference', () => {
    it('constructs from IPreferenceConfig', () => {
        const pref = new Preference({ cookies_backup: 1, block_image: 0 });
        assert.equal(pref.cookiesBackup, 1);
        assert.equal(pref.blockImage, 0);
    });

    it('setCloudBackup forces off sub-settings when cookies=0', () => {
        const pref = new Preference();
        pref.setCloudBackup({ saveCookies: 0, saveIndexedDb: 1 });
        assert.equal(pref.cookiesBackup, 0);
        assert.equal(pref.indexedDbBackup, 0);
        assert.equal(pref.localStorageBackup, 0);
    });

    it('toDict produces snake_case keys', () => {
        const pref = new Preference();
        pref.setCloudBackup({ saveCookies: 1, saveIndexedDb: 1 });
        const dict = pref.toDict();
        assert.equal(dict.cookies_backup, 1);
        assert.equal(dict.indexed_db_backup, 1);
    });
});

// ─── Fingerprint Entity Tests ───────────────────────────────────────

describe('Fingerprint', () => {
    it('setDeviceName sets both fields', () => {
        const fp = new Fingerprint();
        fp.setDeviceName('MyPC');
        assert.equal(fp.deviceName, 'MyPC');
        assert.equal(fp.deviceNameSource, DeviceNameSource.CUSTOM);
    });

    it('toDict produces snake_case keys', () => {
        const fp = new Fingerprint({ ua_type: 1, platform: 'Windows' });
        const dict = fp.toDict();
        assert.equal(dict.ua_type, 1);
        assert.equal(dict.platform, 'Windows');
        assert.equal(dict.device_name, undefined);
    });
});

// ─── Profile Entity Tests ───────────────────────────────────────────

describe('Profile', () => {
    it('constructs from IProfileConfig', () => {
        const profile = new Profile({
            profile_id: 123,
            name: 'Test',
            proxy_config: { proxy_mode: ProxyMode.CUSTOM, proxy_type: ProxyType.DIRECT },
        });
        assert.equal(profile.profileId, 123);
        assert.equal(profile.name, 'Test');
        assert.ok(profile.proxyConfig instanceof Proxy);
        assert.equal(profile.proxyConfig!.proxyMode, ProxyMode.CUSTOM);
    });

    it('randomColor picks from list', () => {
        const profile = new Profile();
        profile.randomColor('list');
        assert.ok(profile.color);
        assert.ok(
            (DEFAULT_PROFILE_COLOR_LIST as readonly string[]).includes(profile.color),
            `Color ${profile.color} should be in the default list`,
        );
    });

    it('randomColor generates hex', () => {
        const profile = new Profile();
        profile.randomColor('random');
        assert.ok(profile.color);
        assert.match(profile.color, /^#[0-9a-f]{6}$/);
    });

    it('setCustomPage sets site_id and site_url', () => {
        const profile = new Profile();
        profile.setCustomPage('https://example.com');
        assert.equal(profile.siteId, 21);
        assert.equal(profile.siteUrl, 'https://example.com');
    });

    it('setBlankPage sets site_id and clears url', () => {
        const profile = new Profile();
        profile.setBlankPage();
        assert.equal(profile.siteId, 22);
        assert.equal(profile.siteUrl, undefined);
    });

    it('toDict produces nested sub-objects', () => {
        const profile = new Profile();
        profile.name = 'Test';
        profile.proxyConfig = new Proxy();
        profile.proxyConfig.changeToCustomMode({ proxyType: ProxyType.HTTP });
        profile.preferenceConfig = new Preference();
        profile.preferenceConfig.setCloudBackup();

        const dict = profile.toDict();
        assert.equal(dict['name'], 'Test');
        assert.ok(typeof dict['proxy_config'] === 'object');
        assert.ok(typeof dict['preference_config'] === 'object');
        assert.equal((dict['proxy_config'] as Record<string, unknown>)['proxy_type'], ProxyType.HTTP);
    });
});

// ─── Client Tests ───────────────────────────────────────────────────

describe('IXBrowserClient', () => {
    it('constructs with default URL', () => {
        const client = new IXBrowserClient();
        // We can't easily test private fields, but we can test that the object is created
        assert.ok(client);
        assert.equal(client.total, null);
    });

    it('constructs with custom target and port', () => {
        const client = new IXBrowserClient('192.168.1.100', 8080);
        assert.ok(client);
    });

    it('showRequestLog getter/setter works', () => {
        const client = new IXBrowserClient();
        assert.equal(client.showRequestLog, false);
        client.showRequestLog = true;
        assert.equal(client.showRequestLog, true);
        client.showRequestLog = false;
        assert.equal(client.showRequestLog, false);
    });
});
