// Saves what the admin posts and what visitors send.
// Uses Supabase when its two settings are present. On your own computer it falls back to a file.

import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_KEY;
const useSupabase = Boolean(url && key);
const file = path.join(process.cwd(), '.data', 'items.json');

// Vercel has no lasting disk, so nothing can be saved there without Supabase
export const canSave = useSupabase || !process.env.VERCEL;

async function supabase(query, options = { cache: 'no-store' }) {
  const res = await fetch(`${url}/rest/v1/items${query}`, {
    ...options,
    signal: AbortSignal.timeout(8000),
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=representation' },
  });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}: ${await res.text()}`);
  return res.json();
}

async function readFile() {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function writeFile(items) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(items, null, 2));
}

// Newest first. Public pages may reuse an answer for five minutes, the admin page always asks again.
export async function list(kind, { fresh = false } = {}) {
  if (!canSave) return [];
  if (useSupabase) {
    return supabase(`?kind=eq.${encodeURIComponent(kind)}&order=created_at.desc&limit=200`, fresh ? { cache: 'no-store' } : { next: { revalidate: 300 } });
  }
  return (await readFile()).filter((item) => item.kind === kind).reverse();
}

// For public pages: an empty list is better than an error page
export async function listOrEmpty(kind) {
  try {
    return await list(kind);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function add(kind, data) {
  if (useSupabase) return (await supabase('', { cache: 'no-store', method: 'POST', body: JSON.stringify({ kind, data }) }))[0];
  const items = await readFile();
  const item = { id: randomUUID(), kind, data, created_at: new Date().toISOString() };
  await writeFile([...items, item]);
  return item;
}

export async function remove(kind, id) {
  if (useSupabase) {
    await supabase(`?kind=eq.${encodeURIComponent(kind)}&id=eq.${encodeURIComponent(id)}`, { cache: 'no-store', method: 'DELETE' });
    return;
  }
  await writeFile((await readFile()).filter((item) => !(item.kind === kind && item.id === id)));
}
