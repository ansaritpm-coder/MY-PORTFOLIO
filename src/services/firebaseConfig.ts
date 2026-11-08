/**
 * Firebase Firestore Cloud Database Service
 * Provides secure cloud synchronization for transmissions, resilient offline fallbacks,
 * and environment-based secret configuration.
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  orderBy,
  limit,
  Firestore,
} from 'firebase/firestore';
import { TransmissionRecord } from './databaseService';

// Read Firebase credentials safely from Vite environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

/**
 * Checks whether valid Firebase configuration keys have been provided
 */
export const isFirebaseConfigured = (): boolean => {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== '' &&
    !firebaseConfig.apiKey.includes('Placeholder') &&
    firebaseConfig.projectId &&
    firebaseConfig.projectId !== '' &&
    !firebaseConfig.projectId.includes('Placeholder')
  );
};

/**
 * Safely initializes Firebase and Firestore instance
 */
export const getFirebaseDB = (): Firestore | null => {
  if (db) return db;

  if (!isFirebaseConfigured()) {
    return null;
  }

  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    return db;
  } catch (err) {
    console.warn('[Firebase] Initialization error, falling back to local IndexedDB:', err);
    return null;
  }
};

/**
 * Saves a transmission record to the Firebase Firestore 'transmissions' collection
 */
export const saveTransmissionToFirestore = async (
  record: TransmissionRecord
): Promise<{ success: boolean; cloudId?: string; error?: string }> => {
  const firestore = getFirebaseDB();

  if (!firestore) {
    return {
      success: false,
      error: 'Firebase not configured in .env. Stored securely in local IndexedDB vault.',
    };
  }

  try {
    const docRef = doc(firestore, 'transmissions', record.id);
    await setDoc(docRef, {
      ...record,
      syncedAt: new Date().toISOString(),
      platform: 'WEB_PORTFOLIO_TACTICAL',
    });

    return {
      success: true,
      cloudId: record.id,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown Firestore sync error';
    console.error('[Firebase] Firestore write failed:', message);
    return {
      success: false,
      error: message,
    };
  }
};

/**
 * Retrieves latest transmissions from Firestore
 */
export const getTransmissionsFromFirestore = async (
  maxResults = 50
): Promise<TransmissionRecord[]> => {
  const firestore = getFirebaseDB();
  if (!firestore) return [];

  try {
    const q = query(
      collection(firestore, 'transmissions'),
      orderBy('timestamp', 'desc'),
      limit(maxResults)
    );
    const querySnapshot = await getDocs(q);
    const records: TransmissionRecord[] = [];

    querySnapshot.forEach((docSnapshot) => {
      records.push(docSnapshot.data() as TransmissionRecord);
    });

    return records;
  } catch (err) {
    console.warn('[Firebase] Query failed, using local database:', err);
    return [];
  }
};
