/**
 * Reset passwords for the three test accounts.
 * Usage: node scripts/reset-test-passwords.mjs
 *
 * Uses the Firebase Admin SDK via the service account configured in .env.local.
 * Alternatively uses firebase-admin's default credential from gcloud auth.
 */

import admin from 'firebase-admin';

// Initialize with default credentials (from gcloud CLI login)
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: 'maawa-baa09',
  });
}

const authAdmin = admin.auth();

const TEST_PASSWORD = 'Maawa2026!';

const accounts = [
  { email: 'client@maawa.test',  displayName: 'Amine Benali (Client)' },
  { email: 'artisan@maawa.test', displayName: 'Karim Plombier (Artisan)' },
  { email: 'admin@maawa.test',   displayName: 'Maawa Admin' },
];

async function main() {
  console.log('🔑 Resetting test account passwords...\n');
  console.log(`   New password for all: ${TEST_PASSWORD}\n`);

  for (const acct of accounts) {
    try {
      const user = await authAdmin.getUserByEmail(acct.email);
      await authAdmin.updateUser(user.uid, { password: TEST_PASSWORD });
      console.log(`   ✅ ${acct.email} → password reset (uid: ${user.uid})`);
    } catch (err) {
      console.error(`   ❌ ${acct.email} → ${err.message}`);
    }
  }

  console.log('\n🎉 Done! You can now log in with:');
  for (const acct of accounts) {
    console.log(`   📧 ${acct.email}  /  🔒 ${TEST_PASSWORD}`);
  }
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
