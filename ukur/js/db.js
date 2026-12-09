// Simpanan tempatan (IndexedDB): projek dan fail (DXF, PDF). Data tidak dihantar ke mana-mana pelayan.
const DB = 'ukur-kadaster', VER = 1;
let dbp;
function open() {
  dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open(DB, VER);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('projects')) d.createObjectStore('projects', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('files')) d.createObjectStore('files');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function tx(store, mode, fn) {
  const d = await open();
  return new Promise((res, rej) => {
    const t = d.transaction(store, mode);
    const out = fn(t.objectStore(store));
    t.oncomplete = () => res(out instanceof IDBRequest ? out.result : out);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error);
  });
}
export const listProjects = () => tx('projects', 'readonly', s => s.getAll());
export const getProject = id => tx('projects', 'readonly', s => s.get(id));
export const saveProject = p => { p.updated = Date.now(); return tx('projects', 'readwrite', s => s.put(p)); };
export async function deleteProject(id) {
  await tx('projects', 'readwrite', s => s.delete(id));
  await tx('files', 'readwrite', s => { s.delete(`${id}:dxf`); s.delete(`${id}:pdf`); });
}
export const getFile = (id, kind) => tx('files', 'readonly', s => s.get(`${id}:${kind}`));
export const putFile = (id, kind, val) => tx('files', 'readwrite', s => s.put(val, `${id}:${kind}`));
export const delFile = (id, kind) => tx('files', 'readwrite', s => s.delete(`${id}:${kind}`));

export async function persist() {
  try { if (navigator.storage?.persist) return await navigator.storage.persist(); } catch { /* abaikan */ }
  return false;
}
