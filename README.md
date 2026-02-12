# ixBrowser Local API — TypeScript

TypeScript client for [ixBrowser Local API V2.0](https://www.ixbrowser.com/doc/v2/local-api/en).

> Ported from the official [Python SDK](https://github.com/ixspyinc/ixbrowser-local-api-python).

## Installation

```bash
npm install ixbrowser-local-api
```

**Requirements:** Node.js 18+ (uses native `fetch`).

## Quick Start

```typescript
import { IXBrowserClient } from 'ixbrowser-local-api';

const client = new IXBrowserClient();

// List profiles
const profiles = await client.getProfileList({ limit: 10 });
console.log(`Found ${profiles.length} profiles`);

// Open a profile
const result = await client.openProfile(profileId, {
  cookiesBackup: false,
  loadProfileInfoPage: false,
});
console.log('WebDriver:', result.webdriver);
console.log('Debug Address:', result.debugging_address);

// Close the profile
await client.closeProfile(profileId);
```

## API Reference

### `new IXBrowserClient(target?, port?)`

| Param | Default | Description |
|-------|---------|-------------|
| `target` | `'127.0.0.1'` | ixBrowser host |
| `port` | `53200` | ixBrowser port |

### Methods

All methods are **async** and throw typed errors on failure.

| Category | Methods |
|----------|---------|
| **Profile List** | `getProfileList()`, `getOpenedProfileList()`, `getNativeOpenedProfileList()` |
| **Profile Open/Close** | `openProfile()`, `openProfileWithRandomFingerprint()`, `closeProfile()`, `closeProfileInBatches()`, `arrangeTileOpenedProfile()` |
| **Profile CRUD** | `createProfile()`, `createProfileByCopying()`, `updateProfile()`, `deleteProfile()`, `emptyRecycleBin()` |
| **Profile Proxy** | `updateProfileToTrafficPackageMode()`, `updateProfileToPurchasedProxyMode()`, `updateProfileToCustomProxyMode()` |
| **Profile Other** | `randomProfileFingerprint()`, `updateProfileGroupsInBatches()`, `clearProfileCache()`, `clearProfileCacheAndCookies()`, `getProfileCookie()`, `updateProfileCookie()` |
| **Transfer** | `createProfileTransferCode()`, `cancelProfileTransferCode()`, `importProfileViaTransferCode()`, `getProfileTransferRecordList()` |
| **Group** | `getGroupList()`, `createGroup()`, `updateGroup()`, `deleteGroup()` |
| **Tag** | `getTagList()`, `createTag()`, `updateTag()`, `deleteTag()` |
| **Proxy** | `getProxyList()`, `createProxy()`, `updateProxy()`, `deleteProxy()` |
| **Proxy Tag** | `getProxyTagList()`, `createProxyTag()`, `updateProxyTag()`, `deleteProxyTag()` |
| **Traffic Package** | `getTrafficPackageList()` |
| **Gateway** | `getGatewayList()`, `switchGateway()` |

### Entity Builders

Use builders to construct typed configuration objects:

```typescript
import { Profile, Proxy, Preference, Fingerprint, ProxyType } from 'ixbrowser-local-api';

// Proxy
const proxy = new Proxy();
proxy.changeToCustomMode({
  proxyType: ProxyType.SOCKS5,
  proxyIp: '192.168.1.1',
  proxyPort: 1080,
});

// Profile
const profile = new Profile();
profile.name = 'My Profile';
profile.randomColor();
profile.setCustomPage('https://google.com');
profile.proxyConfig = proxy;

await client.createProfile(profile);
```

### Error Handling

```typescript
import { IXBrowserError, ResponseError, HttpError } from 'ixbrowser-local-api';

try {
  await client.openProfile(999);
} catch (error) {
  if (error instanceof ResponseError) {
    console.log('API error:', error.code, error.message);
  } else if (error instanceof HttpError) {
    console.log('HTTP error:', error.code);
  }
}
```

## Examples

See the [examples/](examples/) directory for detailed usage:

- `profile_create.ts` — Create a profile with proxy and fingerprint
- `profile_open.ts` — Open and close a profile
- `simple_test.ts` — Comprehensive usage (mirrors Python simple_test.py)

## License

MIT
