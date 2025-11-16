import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../lib/supabaseServer';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { qr, eventId } = body ?? {};

  if (!qr || !eventId) {
    return NextResponse.json({ error: 'Missing qr or eventId' }, { status: 400 });
  }

  // Expect QR in the form "member:{userId}"
  if (!qr.startsWith('member:')) {
    return NextResponse.json({ error: 'Invalid QR format' }, { status: 400 });
  }

  const userId = qr.replace('member:', '');

  const { data, error } = await supabaseAdmin
    .from('checkins')
    .insert({ user_id: userId, event_id: eventId })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ checkin: data }, { status: 201 });
}


