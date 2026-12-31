export interface StoredPhoto {
  blob: Blob;
  fileName: string;
  mimeType: string;
  updatedAt: number;
}

const DB_NAME = 'section_photos_db';
const STORE_NAME = 'photos';
const DB_VERSION = 1;

function openPhotoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open photo storage'));
  });
}

export async function getPhotoEntry(key: string): Promise<StoredPhoto | null> {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve((req.result as StoredPhoto | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error('Failed to load photo'));
    tx.oncomplete = () => db.close();
  });
}

export async function savePhotoBlob(key: string, file: File): Promise<StoredPhoto> {
  const entry: StoredPhoto = {
    blob: file,
    fileName: file.name,
    mimeType: file.type || 'image/jpeg',
    updatedAt: Date.now(),
  };
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(entry, key);
    req.onsuccess = () => resolve(entry);
    req.onerror = () => reject(req.error ?? new Error('Failed to save photo'));
    tx.oncomplete = () => db.close();
  });
}

export async function deletePhotoEntry(key: string): Promise<void> {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Failed to remove photo'));
    tx.oncomplete = () => db.close();
  });
}
