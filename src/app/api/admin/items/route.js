import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '../../../../lib/auth';
import { add, canSave, remove } from '../../../../lib/store';
import { check, FORMS } from '../../../../lib/forms';

const refuse = (message, status) => NextResponse.json({ message }, { status });

async function change(work) {
  if (!(await isAdmin())) return refuse('Please log in again.', 401);
  if (!canSave) return refuse('Saving is not set up. Add the Supabase settings from the README.', 503);
  try {
    const answer = await work();
    if (answer) return answer;
  } catch (error) {
    console.error(error);
    return refuse('Could not save. Check the Supabase settings.', 500);
  }
  revalidatePath('/', 'layout');
  return NextResponse.json({ done: true });
}

export async function POST(request) {
  const input = await request.json().catch(() => null);
  return change(async () => {
    const { data, message } = check(input?.kind, input?.data);
    if (!data) return refuse(message, 400);
    await add(input.kind, data);
  });
}

export async function DELETE(request) {
  const query = new URL(request.url).searchParams;
  const kind = query.get('kind');
  const id = query.get('id') || '';
  return change(async () => {
    if ((kind !== 'message' && !Object.hasOwn(FORMS, kind || '')) || !/^[0-9a-f-]{36}$/i.test(id)) return refuse('Nothing to delete.', 400);
    await remove(kind, id);
  });
}
