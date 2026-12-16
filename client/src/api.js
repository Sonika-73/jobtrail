const BASE = '/api/applications';

async function request(path = '', method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Cannot reach the server. Check that the API is running.');
  return data;
}

export const api = {
  list: () => request(),
  create: (data) => request('', 'POST', data),
  update: (id, data) => request(`/${id}`, 'PATCH', data),
  remove: (id) => request(`/${id}`, 'DELETE'),
  exportUrl: `${BASE}/export.csv`,
};
