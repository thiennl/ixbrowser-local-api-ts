/**
 * Example: Create a profile with proxy and fingerprint configuration.
 *
 * Usage:
 *   npx tsx examples/profile_create.ts
 */

import { IXBrowserClient, Profile, Proxy, Preference, Fingerprint, ProxyType } from '../src/index.js';

async function main() {
    const client = new IXBrowserClient();
    // client.showRequestLog = true;

    // 1. Build a proxy config (custom socks5)
    const proxy = new Proxy();
    proxy.changeToCustomMode({
        proxyType: ProxyType.SOCKS5,
        proxyIp: '192.168.7.96',
        proxyPort: '20001',
        proxyUser: 'user',
        proxyPassword: 'pass',
    });

    // 2. Build a preference config
    const preference = new Preference();
    preference.setCloudBackup({ saveCookies: 1, saveIndexedDb: 0, saveLocalStorage: 0 });

    // 3. Build a fingerprint config
    const fingerprint = new Fingerprint();
    fingerprint.setDeviceName('MyDevice');

    // 4. Build the profile
    const profile = new Profile();
    profile.name = 'My New Profile';
    profile.randomColor();
    profile.setCustomPage('https://www.google.com');
    profile.proxyConfig = proxy;
    profile.preferenceConfig = preference;
    profile.fingerprintConfig = fingerprint;

    try {
        const result = await client.createProfile(profile);
        console.log('Profile created:', result);
    } catch (error) {
        console.error('Failed to create profile:', error);
    }
}

main();
