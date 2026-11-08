/**
 * Tactical Database & WhatsApp Dispatch Service
 * Persists messages in a secure IndexedDB database, synchronizes with Firebase Firestore,
 * and routes dispatches directly to the operator's WhatsApp.
 */

import { SanitizedTransmission } from './security';
import {
  saveTransmissionToFirestore,
  getTransmissionsFromFirestore,
  isFirebaseConfigured,
} from './firebaseConfig';

export interface TransmissionRecord extends SanitizedTransmission {
  id: string;
  status: 'DISPATCHED' | 'ACKNOWLEDGED' | 'ARCHIVED';
  checksum: string;
  syncedToFirebase?: boolean;
}

const DB_NAME = 'ZaraxTacticalDB';
const STORE_NAME = 'transmissions';
const DB_VERSION = 1;

class TacticalDatabaseService {
  private db: IDBDatabase | null = null;

  constructor() {
    this.initDB();
  }

  private initDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (this.db) {
        resolve(this.db);
        return;
      }

      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB not supported in current environment'));
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('timestamp', 'timestamp', { unique: false });
          store.createIndex('email', 'email', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        reject((event.target as IDBOpenDBRequest).error);
      };
    });
  }

  /**
   * Generates a unique tactical transmission identifier
   */
  private generateTransmissionId(): string {
    const hex = Math.random().toString(16).substring(2, 8).toUpperCase();
    const time = Date.now().toString(36).toUpperCase();
    return `CMD-${time}-${hex}`;
  }

  /**
   * Generates a lightweight checksum for integrity verification
   */
  private generateChecksum(content: string): string {
    let hash = 0;
    for (let i = 0; i < content.length; i++) {
      const char = content.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
  }

  /**
   * Persists transmission into both IndexedDB local database and Firebase Firestore
   */
  public async saveTransmission(data: SanitizedTransmission): Promise<TransmissionRecord> {
    const db = await this.initDB();
    const id = this.generateTransmissionId();
    const checksum = this.generateChecksum(data.name + data.email + data.message);

    const record: TransmissionRecord = {
      ...data,
      id,
      status: 'DISPATCHED',
      checksum,
      syncedToFirebase: false,
    };

    // 1. Persist to Local IndexedDB
    await new Promise<void>((resolve, reject) => {
      try {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.add(record);

        request.onsuccess = () => {
          // Backup duplicate in localStorage for redundant persistence
          try {
            const history = JSON.parse(localStorage.getItem('zarax_transmissions_backup') || '[]');
            history.unshift(record);
            localStorage.setItem('zarax_transmissions_backup', JSON.stringify(history.slice(0, 50)));
          } catch {
            // ignore localStorage quota limits
          }
          resolve();
        };

        request.onerror = () => {
          reject(request.error);
        };
      } catch (err) {
        reject(err);
      }
    });

    // 2. Asynchronously sync to Firebase Firestore
    try {
      if (isFirebaseConfigured()) {
        const cloudResult = await saveTransmissionToFirestore(record);
        if (cloudResult.success) {
          record.syncedToFirebase = true;
          // Update record in IndexedDB with syncedToFirebase = true
          const updateTx = db.transaction([STORE_NAME], 'readwrite');
          updateTx.objectStore(STORE_NAME).put(record);
        }
      }
    } catch (firebaseErr) {
      console.warn('[Tactical DB] Firebase sync deferred:', firebaseErr);
    }

    return record;
  }

  /**
   * Retrieves all logged transmissions from Firebase Firestore or local IndexedDB
   */
  public async getAllTransmissions(): Promise<TransmissionRecord[]> {
    // 1. Try fetching latest from Firebase Cloud if online & configured
    if (isFirebaseConfigured()) {
      try {
        const cloudRecords = await getTransmissionsFromFirestore();
        if (cloudRecords && cloudRecords.length > 0) {
          return cloudRecords;
        }
      } catch {
        // fallback to local
      }
    }

    // 2. Fetch from Local IndexedDB
    try {
      const db = await this.initDB();
      return new Promise((resolve) => {
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();

        request.onsuccess = () => {
          const list = request.result as TransmissionRecord[];
          list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
          resolve(list);
        };

        request.onerror = () => {
          resolve(this.getFallbackTransmissions());
        };
      });
    } catch {
      return this.getFallbackTransmissions();
    }
  }

  private getFallbackTransmissions(): TransmissionRecord[] {
    try {
      return JSON.parse(localStorage.getItem('zarax_transmissions_backup') || '[]');
    } catch {
      return [];
    }
  }

  /**
   * Cleans and sanitizes phone numbers for WhatsApp API
   */
  public sanitizePhoneNumber(phone: string): string {
    const clean = phone.replace(/[^0-9]/g, '');
    if (clean.length === 10) {
      return `91${clean}`;
    }
    return clean;
  }

  /**
   * Formats and builds the direct WhatsApp military dispatch URL
   */
  public buildWhatsAppDispatchUrl(transmission: SanitizedTransmission, rawPhoneNumber: string): string {
    const phoneNumber = this.sanitizePhoneNumber(rawPhoneNumber);
    const dateStr = new Date(transmission.timestamp).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const text = [
      `🎖️ *[TACTICAL INCOMING DISPATCH // ZARAXDIGITAL]*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *OPERATOR:* ${transmission.name}`,
      `📧 *COMM CHANNEL:* ${transmission.email}`,
      `🎯 *OBJECTIVE:* ${transmission.subject || 'GENERAL MISSION BRIEF'}`,
      `⏱️ *DISPATCH TIME:* ${dateStr}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📝 *TRANSMISSION BRIEF:*`,
      `${transmission.message}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🛡️ *SECURITY CLEARANCE: VERIFIED 256-BIT*`,
      `☁️ *DATABASE: CLOUD FIRESTORE + LOCAL VAULT*`,
      `⚡ *FORWARDED TO THAMEEMUL ANSARI VIA CINEMATIC PORTAL*`,
    ].join('\n');

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  }
}

export const tacticalDB = new TacticalDatabaseService();
