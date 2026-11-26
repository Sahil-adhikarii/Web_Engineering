const BASE = import.meta.env.VITE_API_URL ?? 'https://jsonplaceholder.typicode.com';

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

export const fetchUsers = () => request('/users');
export const fetchUser = (id) => request(`/users/${id}`);
export const createUser = (body) =>
  request('/users', {
    method: 'POST',
    body: JSON.stringify(body),
  });
