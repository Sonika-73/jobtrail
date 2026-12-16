const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];
const day = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

export default function Board({ items, onMove, onEdit, onDelete }) {
  const drop = (status) => (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (items.some((i) => i._id === id && i.status !== status)) onMove(id, status);
  };

  return (
    <div className="board">
      {STATUSES.map((status) => {
        const column = items.filter((i) => i.status === status);
        return (
          <section key={status} onDragOver={(e) => e.preventDefault()} onDrop={drop(status)}>
            <h2>{status} <span>{column.length}</span></h2>
            {column.map((i) => (
              <article key={i._id} draggable className={i.stale ? 'stale' : ''}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', i._id)}>
                <h3>{i.company}</h3>
                <p>{i.role}</p>
                {i.stale && <strong>Time to follow up</strong>}
                {i.notes && <p>{i.notes}</p>}
                {i.link && <a href={i.link} target="_blank" rel="noreferrer">View posting</a>}
                <details>
                  <summary>History</summary>
                  {i.history.map((h) => <div key={h.at}>{h.status}, {day(h.at)}</div>)}
                </details>
                <select aria-label="Status" value={i.status} onChange={(e) => onMove(i._id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => onEdit(i)}>Edit</button>
                <button onClick={() => window.confirm(`Delete ${i.company}?`) && onDelete(i._id)}>Delete</button>
              </article>
            ))}
            {!column.length && <p className="empty">Drop a job here</p>}
          </section>
        );
      })}
    </div>
  );
}
