import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import Form from './Form.jsx';
import Board from './Board.jsx';

export default function App() {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => setData(await api.list()), []);

  /** Runs an API action, refreshes the board and reports failures. */
  const run = async (action) => {
    try {
      setError('');
      await action();
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  useEffect(() => { load().catch((err) => setError(err.message)); }, [load]);

  const save = async (values) => {
    const ok = await run(() => (editing ? api.update(editing._id, values) : api.create(values)));
    if (ok) setEditing(null);
    return ok;
  };

  const q = query.toLowerCase();
  const items = data?.items.filter((i) => `${i.company} ${i.role}`.toLowerCase().includes(q)) ?? [];

  return (
    <main>
      <header>
        <h1>JobTrail</h1>
        {data && (
          <p>{data.stats.total} tracked, {data.stats.sent} sent, {data.stats.interviewRate}% reached interview, {data.stats.followUps} need a follow-up.</p>
        )}
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <Form key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <div className="tools">
        <input aria-label="Search" placeholder="Search company or role" value={query} onChange={(e) => setQuery(e.target.value)} />
        <a href={api.exportUrl}>Export CSV</a>
      </div>
      {!data ? <p>{error ? 'Reload to try again.' : 'Loading…'}</p> : (
        <Board
          items={items}
          onMove={(id, status) => run(() => api.update(id, { status }))}
          onEdit={setEditing}
          onDelete={(id) => run(() => api.remove(id))}
        />
      )}
    </main>
  );
}
