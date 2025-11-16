import { supabaseAdmin } from '../../../../../lib/supabaseServer';
import type { GuestlistRequest, Profile } from '@tape-club/shared';

interface Row extends GuestlistRequest {
  profiles: Profile;
}

async function getGuestlist(eventId: string): Promise<Row[]> {
  const { data } = await supabaseAdmin
    .from('guestlist_requests')
    .select('*, profiles(*)')
    .eq('event_id', eventId)
    .order('created_at', { ascending: true });
  return (data ?? []) as Row[];
}

async function updateStatus(formData: FormData) {
  'use server';
  const id = formData.get('id')?.toString() ?? '';
  const status = formData.get('status')?.toString() ?? '';
  if (!id || !status) return;
  await supabaseAdmin.from('guestlist_requests').update({ status }).eq('id', id);
}

export default async function GuestlistPage({
  params
}: {
  params: { id: string };
}) {
  const rows = await getGuestlist(params.id);

  return (
    <div className="w-full max-w-5xl mx-auto py-10">
      <h1 className="text-xl font-semibold tracking-[0.25em] uppercase mb-6">
        Guestlist
      </h1>
      <p className="text-sm text-slate-400 mb-4">
        Demandes pour l’événement #{params.id}
      </p>

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-900/90 border-b border-slate-800">
            <tr>
              <th className="text-left px-4 py-2">Nom</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Statut</th>
              <th className="text-right px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-slate-800/80">
                <td className="px-4 py-2">
                  {row.profiles.first_name} {row.profiles.last_name}
                </td>
                <td className="px-4 py-2">{row.profiles.email}</td>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs capitalize">
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  <div className="inline-flex gap-2">
                    <form action={updateStatus}>
                      <input type="hidden" name="id" value={row.id} />
                      <input type="hidden" name="status" value="approved" />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-full bg-emerald-500/90 hover:bg-emerald-400 text-slate-950 text-xs font-medium"
                      >
                        Approuver
                      </button>
                    </form>
                    <form action={updateStatus}>
                      <input type="hidden" name="id" value={row.id} />
                      <input type="hidden" name="status" value="rejected" />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-full bg-rose-500/90 hover:bg-rose-400 text-slate-950 text-xs font-medium"
                      >
                        Rejeter
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="px-4 py-4 text-sm text-slate-400" colSpan={4}>
                  Aucune demande pour cet événement pour l’instant.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-right">
        <button
          type="button"
          onClick={() => {
            // TODO: implémenter l’export CSV / Excel
            // Pour le prototype on logue simplement côté serveur / console.
            console.log('TODO: export guestlist for event', params.id);
          }}
          className="inline-flex items-center rounded-full border border-slate-600 px-3.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800 transition"
        >
          Exporter la liste (TODO)
        </button>
      </div>
    </div>
  );
}


