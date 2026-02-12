/**
 * Comprehensive usage example — mirrors the Python simple_test.py
 *
 * Usage:
 *   npx tsx examples/simple_test.ts
 *
 * NOTE: Uncomment the sections you want to test.
 * Requires a running ixBrowser instance on 127.0.0.1:53200.
 */

import {
    IXBrowserClient,
    ProxyType,
    DataPackageProviderAGateway,
} from '../src/index.js';

const client = new IXBrowserClient();
client.showRequestLog = true;

async function main() {
    // ---- Clear profile cache ----
    // const profileIds = [250, 251];
    // const data = await client.clearProfileCache(profileIds);
    // console.log('Cache cleared:', data);

    // ---- Update profile to purchased proxy mode ----
    // const data = await client.updateProfileToPurchasedProxyMode(250, 29040);
    // console.log(data);

    // ---- Update profile to custom proxy mode ----
    // const data = await client.updateProfileToCustomProxyMode(250, {
    //   proxyType: ProxyType.DIRECT,
    // });
    // console.log(data);

    // ---- Random profile fingerprint ----
    // const data = await client.randomProfileFingerprint(250);
    // console.log(data);

    // ---- Get profile cookies ----
    // const data = await client.getProfileCookie(251);
    // console.log(data);

    // ---- Update profile cookies ----
    // const data = await client.updateProfileCookie(250, null);
    // console.log(data);

    // ---- Delete profile ----
    // const data = await client.deleteProfile(250);
    // console.log(data);

    // ---- Empty recycle bin ----
    // const data = await client.emptyRecycleBin();
    // console.log('Recycle bin emptied:', data);

    // ---- Close profile in batches ----
    // const ids = [254, 251];
    // for (const id of ids) {
    //   const result = await client.openProfile(id, { cookiesBackup: false, loadProfileInfoPage: false });
    //   console.log(id, result);
    // }
    // await new Promise(r => setTimeout(r, 30_000));
    // const data = await client.closeProfileInBatches(ids);
    // console.log(ids, 'result:', data);

    // ---- Update profile to traffic package mode ----
    // const data = await client.updateProfileToTrafficPackageMode(27, 10, {
    //   country: 'us',
    //   city: 'Ada',
    //   gateway: DataPackageProviderAGateway.CN_US2,
    // });
    // console.log(data);

    // ---- Update profile groups in batches ----
    // const data = await client.updateProfileGroupsInBatches([250, 251], 77);
    // console.log(data);

    // ---- Create group ----
    // const data = await client.createGroup('test', 1000);
    // console.log(data);

    // ---- Update group ----
    // const data = await client.updateGroup(7392, 'test1', 999);
    // console.log(data);

    // ---- Delete group ----
    // const data = await client.deleteGroup(7392);
    // console.log(data);

    // ---- Create proxy ----
    // const data = await client.createProxy(ProxyType.SOCKS5, '192.168.7.92', '20001', {
    //   proxyUser: 'test',
    //   proxyPassword: 'test',
    //   note: 'test',
    //   tag: ['test', 'test1'],
    // });
    // console.log(data);

    // ---- Update proxy ----
    // const data = await client.updateProxy(21350836, {
    //   proxyType: ProxyType.HTTP,
    //   proxyIp: '192.168.7.93',
    //   proxyPort: '20002',
    //   proxyUser: 'test1',
    //   proxyPassword: 'test1',
    //   note: 'test1',
    // });
    // console.log(data);

    // ---- Delete proxy ----
    // const data = await client.deleteProxy(757071);
    // console.log(data);

    // ---- Get opened profile list ----
    // const data = await client.getOpenedProfileList();
    // console.log(data);

    // ---- Arrange tile opened profiles ----
    // const data = await client.arrangeTileOpenedProfile();
    // console.log(data);

    // ---- Get gateway list ----
    const data = await client.getGatewayList();
    console.log(data);

    // ---- Switch gateway ----
    // const data = await client.switchGateway(2);
    // console.log(data);
}

main().catch(console.error);
