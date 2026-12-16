import { useState } from 'react';

const EMPTY = { company: '', role: '', link: '', notes: '' };

export default function Form({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(Object.keys(EMPTY).map((k) => [k, initial?.[k] ?? ''])));
  const [busy, setBusy] = useState(false);

  const field = (name, label, props) => (
    <input aria-label={label} placeholder={label} value={values[name]} {...props}
      onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
  );

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    if ((await onSave(values)) && !initial) setValues(EMPTY);
    setBusy(false);
  };

  return (
    <form onSubmit={submit}>
      {field('company', 'Company', { required: true, maxLength: 100 })}
      {field('role', 'Role', { required: true, maxLength: 100 })}
      {field('link', 'Job link (https://…)', { type: 'url', maxLength: 500 })}
      {field('notes', 'Notes', { maxLength: 2000 })}
      <button disabled={busy}>{initial ? 'Save changes' : 'Add job'}</button>
      {initial && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
