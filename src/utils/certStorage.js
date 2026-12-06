// Persistent certificate storage:
// - Metadata stored in localStorage
// - Uploaded image Data URLs/Blobs stored in IndexedDB so large images never overflow localStorage

const METADATA_KEY = 'abinaya_certificates_meta_v2';
const DB_NAME = 'AbinayaPortfolioCertsDB';
const STORE_NAME = 'certificateImages';

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveCertificateImage(id, dataUrl) {
  if (!dataUrl) return;
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(dataUrl, id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful fallback if IndexedDB is unavailable
  }
}

export async function getCertificateImage(id) {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || '');
      req.onerror = () => reject(req.error);
    });
  } catch {
    return '';
  }
}

export async function deleteCertificateImage(id) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export function loadCertificateMetadata(initialDefaults) {
  try {
    const raw = localStorage.getItem(METADATA_KEY);
    if (!raw) return initialDefaults;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : initialDefaults;
  } catch {
    return initialDefaults;
  }
}

export function saveCertificateMetadata(list) {
  try {
    const stripped = list.map(({ imageDataUrl, ...meta }) => meta);
    localStorage.setItem(METADATA_KEY, JSON.stringify(stripped));
  } catch {
    // Ignore
  }
}
