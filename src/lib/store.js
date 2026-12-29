// Saves what the admin posts and what visitors send.
// Uses the PostgreSQL database in DATABASE_URL. On your own computer it falls back to a file.

import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { unstable_cache } from 'next/cache';
import { connect } from './database.mjs';

const url = process.env.DATABASE_URL;
// Kept between reloads while developing, so connections do not pile up
const sql = url ? (globalThis.chennaiNowSql ??= connect(url, { max: 3, idle_timeout: 20 })) : null;
const file = path.join(process.cwd(), '.data', 'items.json');

// Vercel has no lasting disk, so nothing can be saved there without a database
export const canSave = Boolean(sql) || !process.env.VERCEL;

const asItem = (row) => ({ ...row, created_at: row.created_at.toISOString() });

async function read(kind) {
  const rows = await sql`select id, kind, data, created_at from items where kind = ${kind} order by created_at desc limit 200`;
  return rows.map(asItem);
}

const readCached = unstable_cache(read, ['items'], { revalidate: 300 });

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
  if (sql) return fresh ? read(kind) : readCached(kind);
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
  if (sql) {
    const [row] = await sql`insert into items (kind, data) values (${kind}, ${sql.json(data)}) returning id, kind, data, created_at`;
    return asItem(row);
  }
  const items = await readFile();
  const item = { id: randomUUID(), kind, data, created_at: new Date().toISOString() };
  await writeFile([...items, item]);
  return item;
}

export async function remove(kind, id) {
  if (sql) {
    await sql`delete from items where kind = ${kind} and id = ${id}`;
    return;
  }
  await writeFile((await readFile()).filter((item) => !(item.kind === kind && item.id === id)));
}
