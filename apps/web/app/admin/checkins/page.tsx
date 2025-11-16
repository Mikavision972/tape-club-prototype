import { supabaseAdmin } from '../../../lib/supabaseServer';
import type { Checkin, Event, Profile } from '@tape-club/shared';

interface Row extends Checkin {
  events: Event;
  profiles: Profile;
}

async function getCheckins(): Promise<Row[]> {
  const { data } = await supabaseAdmin
    .from('checkins')
    .select('*, events(*), profiles(*)')
    .order('checked_in_at', { ascending: false })
    .limit(100);
  return (data ?? []) as Row[];
}

export default async function CheckinsPage() {
  const rows = await getCheckins();

  return (
    <div className="w-full max-w-5xl mx-auto py-10">
      <h1 className="text-xl font-semibold tracking-[0.25em] uppercase mb-6">
        Check-ins
      </h1>
      <p className="text-sm text-slate-400 mb-4">
        Derniers check-ins enregistrés à l’entrée du club.
      </p>

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900/90 border-b border-slate-800">
            <tr>
              <th className="text-left px-4 py-2">Membre</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Événement</th>
              <th className="text-left px-4 py-2">Date / heure</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-slate-800/80">
                <td className="px-4 py-2">
                  {row.profiles.first_name} {row.profiles.last_name}
                </td>
                <td className="px-4 py-2">{row.profiles.email}</td>
                <td className="px-4 py-2">{row.events.name}</td>
                <td className="px-4 py-2">
                  {new Date(row.checked_in_at).toLocaleString()}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="px-4 py-4 text-sm text-slate-400" colSpan={4}>
                  Aucun check-in enregistré pour l’instant.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


