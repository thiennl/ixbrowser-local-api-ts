/**
 * Example: Open a random profile, then close it.
 *
 * Usage:
 *   npx tsx examples/profile_open.ts
 */

import { IXBrowserClient } from '../src/index.js';

async function main() {
    const client = new IXBrowserClient();
    // client.showRequestLog = true;

    try {
        // 1. Get profile list
        const profiles = await client.getProfileList({ limit: 10 });
        console.log(`Found ${profiles.length} profiles (total: ${client.total})`);

        if (profiles.length === 0) {
            console.log('No profiles found.');
            return;
        }

        // 2. Pick a random profile
        const randomProfile = profiles[Math.floor(Math.random() * profiles.length)] as {
            profile_id: number;
        };
        const profileId = randomProfile.profile_id;
        console.log('Random profile_id:', profileId);

        // 3. Open the profile
        const openResult = await client.openProfile(profileId, {
            cookiesBackup: false,
            loadProfileInfoPage: false,
        });
        console.log('Profile opened:');
        console.log('  webdriver:', openResult.webdriver);
        console.log('  debugging_address:', openResult.debugging_address);

        // 4. Wait a bit, then close it
        console.log('Waiting 10 seconds before closing...');
        await new Promise((resolve) => setTimeout(resolve, 10_000));

        const closeResult = await client.closeProfile(profileId);
        console.log('Profile closed:', closeResult);
    } catch (error) {
        console.error('Error:', error);
    }
}

main();
