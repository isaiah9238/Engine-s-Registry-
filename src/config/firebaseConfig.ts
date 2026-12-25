/**
 * Resilient Firebase Configuration
 *
 * What the Firebase API & keys mean in this app:
 * - `apiKey` (Firebase Web API Key): Public project identifier used by the browser
 *   SDK to route requests to Firebase Auth, Cloud Firestore (`skills` and
 *   `agent_memories` collections), and Cloud Storage (`/skills/{skillId}/`).
 *   It is NOT a private admin secret — data access is protected by `firestore.rules`
 *   and Firebase Authentication, not by hiding this Web API key.
 * - Private credentials (`serviceAccountKey.json`, `GEMINI_API_KEY`, `.env*`) live
 *   strictly on the server (`server.ts`) and are listed in `.gitignore`.
 *
 * Reads from process.env / secrets with fallback defaults to prevent crashes
 * if firebase-applet-config.json is moved or deleted.
 */

import appletConfig from '../../firebase-applet-config.json';

export interface FirebaseAppConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId: string;
  storageBucket: string;
  messagingSenderId: string;
  measurementId: string;
  oAuthClientId: string;
  recaptchaSiteKey: string;
}

const resolveStorageBucket = (): string => {
  const bucket =
    appletConfig.storageBucket ||
    (typeof process !== 'undefined' ? process.env?.FIREBASE_STORAGEBUCKET : undefined);
  if (!bucket) return 'gen-lang-client-0573899362.firebasestorage.app';
  if (bucket.endsWith('.ap')) return bucket + 'p';
  return bucket;
};

export const resolvedFirebaseConfig: FirebaseAppConfig = {
  projectId:
    appletConfig.projectId ||
    (typeof process !== 'undefined' && process.env?.FIREBASE_PROJECT_ID) ||
    'gen-lang-client-0573899362',
  appId:
    appletConfig.appId ||
    (typeof process !== 'undefined' && process.env?.FIREBASE_APPID) ||
    '1:273839089094:web:e292dcebd03b5a65e3bec7',
  apiKey:
    appletConfig.apiKey ||
    (typeof process !== 'undefined' && process.env?.FIREBASE_API_KEY) ||
    '',
  authDomain:
    appletConfig.authDomain ||
    (typeof process !== 'undefined' && process.env?.FIREBASE_AUTHDOMAIN) ||
    'gen-lang-client-0573899362.firebaseapp.com',
  firestoreDatabaseId:
    appletConfig.firestoreDatabaseId ||
    (typeof process !== 'undefined' && process.env?.FIRESTORE_DATABASE_ID) ||
    'ai-studio-cf7d8c68-3d56-4be3-9582-2d8d0481bcfc',
  storageBucket: resolveStorageBucket(),
  messagingSenderId:
    appletConfig.messagingSenderId ||
    (typeof process !== 'undefined' && process.env?.FIREBASE_MESSAGINGSENDER) ||
    '273839089094',
  measurementId: appletConfig.measurementId || '',
  oAuthClientId:
    appletConfig.oAuthClientId ||
    '273839089094-bhngsnq05plpj0jpqj6bnm9dbg7mm65g.apps.googleusercontent.com',
  recaptchaSiteKey:
    appletConfig.recaptchaSiteKey ||
    (typeof process !== 'undefined' && process.env?.RECAPTCHA_SITE_KEY) ||
    '',
};

export default resolvedFirebaseConfig;
