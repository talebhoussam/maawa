/**
 * Firebase Admin SDK initialization (server-only).
 *
 * Imported by API routes. Uses the service account credentials from env.
 *
 * IMPORTANT: this file must not be imported by client components. The
 * `import 'server-only'` directive throws a build error if it ever is.
 */

import 'server-only';
import { cert, applicationDefault, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth as getAdminAuth, type Auth as AdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore, type Firestore as AdminFirestore } from 'firebase-admin/firestore';
import { getStorage as getAdminStorage, type Storage as AdminStorage } from 'firebase-admin/storage';
import { serverEnv } from './env';

let app: App | undefined;

function hasRealServiceAccount(): boolean {
  const pid = serverEnv.FIREBASE_ADMIN_PROJECT_ID;
  const email = serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL;
  const key = serverEnv.FIREBASE_ADMIN_PRIVATE_KEY;
  if (!pid || !email || !key) return false;
  if (pid.startsWith('dummy') || email.startsWith('dummy')) return false;
  if (key.includes('dummy-key')) return false;
  return true;
}

function getOrInitApp(): App {
  if (app) return app;
  const existing = getApps();
  if (existing.length > 0) {
    app = existing[0];
    return app;
  }

  const projectId = serverEnv.FIREBASE_ADMIN_PROJECT_ID?.startsWith('dummy')
    ? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    : serverEnv.FIREBASE_ADMIN_PROJECT_ID;

  if (hasRealServiceAccount()) {
    /* Production path: use explicit service-account credentials. */
    app = initializeApp({
      credential: cert({
        projectId:   serverEnv.FIREBASE_ADMIN_PROJECT_ID,
        clientEmail: serverEnv.FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey:  serverEnv.FIREBASE_ADMIN_PRIVATE_KEY,
      }),
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
  } else {
    /* Dev fallback: use Application Default Credentials (e.g. from
       `firebase login` or GOOGLE_APPLICATION_CREDENTIALS). */
    console.warn('[firebase-admin] No real service account found — using ADC fallback.');
    app = initializeApp({
      credential: applicationDefault(),
      projectId,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
  }
  return app;
}

/* Lazy getters — the Admin SDK is heavy and we only want it instantiated
   the first time an API route actually needs it. */
export const adminAuth:      () => AdminAuth      = () => getAdminAuth(getOrInitApp());
export const adminDb:        () => AdminFirestore = () => getAdminFirestore(getOrInitApp());
export const adminStorage:   () => AdminStorage   = () => getAdminStorage(getOrInitApp());
