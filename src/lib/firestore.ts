import { Firestore } from '@google-cloud/firestore';

const globalForFirestore = globalThis as unknown as {
  __firestore?: Firestore;
};

/**
 * Devuelve una instancia singleton de Firestore usando Application Default Credentials (ADC).
 */
export function getFirestore(): Firestore {
  if (!globalForFirestore.__firestore) {
    globalForFirestore.__firestore = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT,
      databaseId: process.env.FIRESTORE_DATABASE_ID || '(default)',
    });
  }
  return globalForFirestore.__firestore;
}
