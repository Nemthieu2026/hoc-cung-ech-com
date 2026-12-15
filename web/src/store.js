// Lưu từ vựng người lớn thêm (IndexedDB, chỉ trên máy)
let dbp = null;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open('hoc-cung-ech-com', 2);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('words')) d.createObjectStore('words', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('voices')) d.createObjectStore('voices', { keyPath: 'text' });
    };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return dbp;
}
function tx(mode, fn, store = 'words') {
  return db().then((d) => new Promise((res, rej) => {
    const t = d.transaction(store, mode); const s = t.objectStore(store);
    const r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error);
  }));
}
export const all = () => tx('readonly', (s) => s.getAll()).then((x) => (x || []).sort((a, b) => a.created - b.created));
export const put = (w) => tx('readwrite', (s) => s.put(w));
export const del = (id) => tx('readwrite', (s) => s.delete(id));

// giọng người lớn ghi âm thay cho từ có sẵn: { text, audio }
export const allVoices = () => tx('readonly', (s) => s.getAll(), 'voices').then((x) => x || []);
export const putVoice = (text, audio) => tx('readwrite', (s) => s.put({ text, audio }), 'voices');
export const delVoice = (text) => tx('readwrite', (s) => s.delete(text), 'voices');
