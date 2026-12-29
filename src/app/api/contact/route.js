import { NextResponse } from 'next/server';
import { crmUrl, isTheirs, sendMessage } from '../../../lib/crm';
import { add, canSave } from '../../../lib/store';
import { checkMessage } from '../../../lib/forms';
import { tooMany } from '../../../lib/limit';

export async function POST(request) {
  if (!crmUrl && !canSave) return NextResponse.json({ message: 'The form is not set up yet. Please send an email instead.' }, { status: 503 });
  if (tooMany(request, 'contact', 5, 60)) return NextResponse.json({ message: 'Too many messages. Please try again in an hour.' }, { status: 429 });

  const input = await request.json().catch(() => null);
  // People never see this box, so only a bot fills it
  if (input?.website) return NextResponse.json({ done: true });

  const { data, message } = checkMessage(input);
  if (!data) return NextResponse.json({ message }, { status: 400 });

  if (crmUrl) {
    try {
      await sendMessage(data, new URL('/contact-us', request.url).href);
      return NextResponse.json({ done: true });
    } catch (error) {
      if (isTheirs(error)) return NextResponse.json({ message: error.message }, { status: 400 });
      console.error(error);
      if (!canSave) return NextResponse.json({ message: 'Your message was not sent. Please send an email instead.' }, { status: 502 });
      // Keep the message here, so that it is not lost
    }
  }

  try {
    await add('message', data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Your message was not saved. Please send an email instead.' }, { status: 500 });
  }
  return NextResponse.json({ done: true });
}
