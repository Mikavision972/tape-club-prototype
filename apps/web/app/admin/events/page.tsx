import Link from 'next/link';
import { supabaseAdmin } from '../../../lib/supabaseServer';
import type { Event } from '@tape-club/shared';

async function getEvents(): Promise<Event[]> {
  const { data } = await supabaseAdmin
    .from('events')
    .select('*')
    .order('start_at', { ascending: true });
  return (data ?? []) as Event[];
}

async function createEvent(formData: FormData) {
  'use server';
  const name = formData.get('name')?.toString() ?? '';
  const description = formData.get('description')?.toString() ?? '';
  const location = formData.get('location')?.toString() ?? '';
  const start_at = formData.get('start_at')?.toString() ?? '';
  const capacity = Number(formData.get('capacity') ?? '0') || null;

  if (!name || !start_at) return;

  await supabaseAdmin.from('events').insert({
    name,
    description: description || null,
    location: location || null,
    start_at,
    capacity
  });
}

export default async function AdminEventsPage() {
  const events = await getEvents();

  return (
    <div className="w-full max-w-6xl mx-auto py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold tracking-[0.25em] uppercase">Events</h1>
          <p className="text-sm text-slate-400 mt-1">
            Gestion des événements et accès rapides à la guestlist.
          </p>
        </div>
        <Link
          href="/admin/checkins"
          className="text-sm text-slate-300 hover:text-white underline underline-offset-4"
        >
          Voir les check-ins
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr,1.2fr] gap-8">
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-slate-200 mb-4">
            Événements à venir
          </h2>
          <div className="space-y-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/80 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{event.name}</p>
                  <p className="text-xs text-slate-400">
                    {event.location} • {new Date(event.start_at).toLocaleString()}
                  </p>
                </div>
                <Link
                  href={`/admin/events/${event.id}/guestlist`}
                  className="text-xs px-3 py-1.5 rounded-full border border-violet-400/60 text-violet-200 hover:bg-violet-500 hover:text-slate-950 transition"
                >
                  Voir la guestlist
                </Link>
              </div>
            ))}
            {events.length === 0 && (
              <p className="text-sm text-slate-400">
                Aucun événement pour l’instant. Crée une nouvelle date à droite.
              </p>
            )}
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-slate-200 mb-4">
            Créer un nouvel événement
          </h2>
          <form action={createEvent} className="space-y-3">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Nom</label>
              <input
                name="name"
                required
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Description</label>
              <textarea
                name="description"
                rows={3}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Lieu</label>
              <input
                name="location"
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Date & heure (ISO, ex: 2025-05-01T22:00:00Z)
              </label>
              <input
                name="start_at"
                required
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Capacité</label>
              <input
                name="capacity"
                type="number"
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <button
              type="submit"
              className="w-full mt-3 inline-flex items-center justify-center rounded-full bg-violet-500 hover:bg-violet-400 text-slate-950 text-sm font-medium py-2.5 transition"
            >
              Créer l’événement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}


