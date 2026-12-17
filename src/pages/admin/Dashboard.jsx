import { useCallback, useEffect, useState } from 'react';
import Alert from '../../components/Alert';
import Modal from '../../components/Modal';
import Spinner from '../../components/Spinner';
import { SESSIONS, sessionTitle } from '../../data/content';
import { useAuth } from '../../hooks/useAuth';
import { deleteRow, fetchAll, STATUSES, updateStatus } from '../../lib/admin';

const BADGE = {
  pending: 'bg-brand-100 text-brand-700', confirmed: 'bg-green-100 text-green-800',
  waitlisted: 'bg-navy-100 text-navy-800', cancelled: 'bg-red-100 text-red-800',
};
const formatDate = (value) => new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const Badge = ({ status }) => <span className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${BADGE[status]}`}>{status}</span>;

export default function Dashboard() {
  const { signOut, session } = useAuth();
  const [tab, setTab] = useState('registrations');
  const [rows, setRows] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null); // { table, row }

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [registrations, inbox] = await Promise.all([fetchAll('registrations'), fetchAll('contact_messages')]);
      setRows(registrations);
      setMessages(inbox);
    } catch (e) {
      console.error(e);
      setError('Could not load data. Check your connection and that schema.sql has been run.');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const term = search.trim().toLowerCase();
  const filtered = rows.filter((r) =>
    (!status || r.status === status) &&
    (!sessionId || r.session_id === sessionId) &&
    (!term || [r.full_name, r.email, r.phone, r.institution, r.designation].some((v) => v.toLowerCase().includes(term))));

  async function changeStatus(row, next) {
    setBusy(true); setError(''); setNotice('');
    try {
      const updated = await updateStatus(row.id, next);
      setRows((all) => all.map((r) => (r.id === updated.id ? updated : r)));
      setViewing((current) => (current?.id === updated.id ? updated : current));
      setNotice(`${updated.full_name} is now ${updated.status}.`);
    } catch (e) {
      console.error(e);
      setError('The status was not changed. Refresh and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete() {
    const { table, row } = deleting;
    setBusy(true); setError(''); setNotice('');
    try {
      await deleteRow(table, row.id);
      const remove = (all) => all.filter((r) => r.id !== row.id);
      if (table === 'registrations') setRows(remove); else setMessages(remove);
      setNotice('Deleted.');
    } catch (e) {
      console.error(e);
      setError('Nothing was deleted. Refresh and try again.');
    } finally {
      setBusy(false);
      setDeleting(null);
    }
  }

  const statusSelect = (row) => (
    <select className="field w-auto capitalize" value={row.status} disabled={busy} aria-label={`Status for ${row.full_name}`} onChange={(e) => changeStatus(row, e.target.value)}>
      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
    </select>
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-3xl font-bold">Admin dashboard</h1><p className="text-sm">Signed in as {session?.user?.email}</p></div>
        <div className="flex gap-2">
          <button type="button" className="btn btn-outline" onClick={load} disabled={loading}>Refresh</button>
          <button type="button" className="btn btn-navy" onClick={signOut}>Sign out</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[['Total', rows.length], ...STATUSES.map((s) => [s, rows.filter((r) => r.status === s).length])].map(([label, n]) => (
          <div key={label} className="card p-4"><p className="capitalize">{label}</p><p className="text-3xl font-bold">{loading ? '–' : n}</p></div>
        ))}
      </div>

      <div className="mt-6 flex gap-2">
        {[['registrations', 'Registrations'], ['messages', `Messages (${messages.length})`]].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`btn ${tab === id ? 'btn-navy' : 'btn-outline'}`}>{label}</button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {error && <Alert type="error">{error}</Alert>}
        {notice && <Alert type="success">{notice}</Alert>}
      </div>

      {loading ? <Spinner label="Loading data" /> : tab === 'registrations' ? (
        <>
          <div className="mt-4 grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
            <input className="field" type="search" placeholder="Search name, email, phone, institution…" aria-label="Search participants" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="field capitalize" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="field" aria-label="Filter by session" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
              <option value="">All sessions</option>
              {SESSIONS.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
            <button type="button" className="btn btn-outline" onClick={() => { setSearch(''); setStatus(''); setSessionId(''); }}>Clear</button>
          </div>
          <p className="my-3 text-sm">Showing {filtered.length} of {rows.length}</p>
          {filtered.length === 0 ? (
            <p className="card text-center">{rows.length ? 'No participants match your search or filters.' : 'No registrations yet.'}</p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
              <table className="w-full min-w-[52rem] text-left">
                <thead className="bg-navy-800 text-white"><tr>{['Participant', 'Session', 'Registered', 'Status', 'Actions'].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.id} className="border-t border-navy-100">
                      <td className="p-3"><p className="font-semibold">{r.full_name}</p><p className="text-sm">{r.email}</p></td>
                      <td className="p-3">{sessionTitle(r.session_id)}</td>
                      <td className="p-3 text-sm">{formatDate(r.created_at)}</td>
                      <td className="p-3">{statusSelect(r)}</td>
                      <td className="p-3"><div className="flex gap-2">
                        <button type="button" className="btn btn-outline px-4" onClick={() => setViewing(r)}>View</button>
                        <button type="button" className="btn btn-danger px-4" onClick={() => setDeleting({ table: 'registrations', row: r })}>Delete</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <div className="mt-4 space-y-3">
          {messages.length === 0 && <p className="card text-center">No messages yet.</p>}
          {messages.map((m) => (
            <article key={m.id} className="card">
              <h2 className="text-xl font-semibold break-words">{m.subject}</h2>
              <p className="text-sm break-words">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a> · {formatDate(m.created_at)}</p>
              <p className="mt-3 whitespace-pre-wrap break-words">{m.message}</p>
              <button type="button" className="btn btn-danger mt-4" onClick={() => setDeleting({ table: 'contact_messages', row: m })}>Delete</button>
            </article>
          ))}
        </div>
      )}

      {viewing && (
        <Modal title="Participant details" onClose={() => setViewing(null)}>
          <dl className="grid gap-3 sm:grid-cols-2">
            {[['Full name', viewing.full_name], ['Email', viewing.email], ['Phone', viewing.phone], ['Institution', viewing.institution],
              ['Designation', viewing.designation], ['Session', sessionTitle(viewing.session_id)], ['Registered', formatDate(viewing.created_at)]].map(([k, v]) => (
              <div key={k}><dt className="text-sm font-bold">{k}</dt><dd className="break-words">{v}</dd></div>
            ))}
            <div><dt className="text-sm font-bold">Status</dt><dd><Badge status={viewing.status} /></dd></div>
          </dl>
          <div className="mt-6 flex items-center gap-3"><span className="font-semibold">Change status</span>{statusSelect(viewing)}</div>
        </Modal>
      )}

      {deleting && (
        <Modal title="Confirm deletion" onClose={() => !busy && setDeleting(null)}>
          <p>Permanently delete the {deleting.table === 'registrations' ? 'registration' : 'message'} from <strong>{deleting.row.full_name ?? deleting.row.name}</strong>? This cannot be undone.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" className="btn btn-outline" onClick={() => setDeleting(null)} disabled={busy}>Cancel</button>
            <button type="button" className="btn btn-danger" onClick={confirmDelete} disabled={busy}>{busy ? 'Deleting…' : 'Delete'}</button>
          </div>
        </Modal>
      )}
    </>
  );
}
