export type StoredVideo =
  | { type: 'file'; blob: Blob; fileName: string; mimeType: string; updatedAt: number }
  | { type: 'url'; url: string; updatedAt: number };

const DB_NAME = 'maryam_color_videos_db';
const STORE_NAME = 'videos';
const DB_VERSION = 1;

function openVideoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open video storage'));
  });
}

export async function getVideoEntry(key: string): Promise<StoredVideo | null> {
  const db = await openVideoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve((req.result as StoredVideo | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error('Failed to load video'));
    tx.oncomplete = () => db.close();
  });
}

export async function saveVideoBlob(key: string, file: File): Promise<StoredVideo> {
  const entry: StoredVideo = {
    type: 'file',
    blob: file,
    fileName: file.name,
    mimeType: file.type || 'video/mp4',
    updatedAt: Date.now(),
  };
  const db = await openVideoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(entry, key);
    req.onsuccess = () => resolve(entry);
    req.onerror = () => reject(req.error ?? new Error('Failed to save video'));
    tx.oncomplete = () => db.close();
  });
}

export async function saveVideoUrl(key: string, rawUrl: string): Promise<StoredVideo> {
  const trimmed = rawUrl.trim();
  const parsed = new URL(trimmed);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Only http:// or https:// links are allowed.');
  }
  const entry: StoredVideo = {
    type: 'url',
    url: parsed.toString(),
    updatedAt: Date.now(),
  };
  const db = await openVideoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(entry, key);
    req.onsuccess = () => resolve(entry);
    req.onerror = () => reject(req.error ?? new Error('Failed to save video link'));
    tx.oncomplete = () => db.close();
  });
}

export async function deleteVideoEntry(key: string): Promise<void> {
  const db = await openVideoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Failed to remove video'));
    tx.oncomplete = () => db.close();
  });
}

export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let videoId: string | null = null;

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] || null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] || null;
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] || null;
      }
    }

    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return null;
  } catch {
    return null;
  }
}
