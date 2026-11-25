import { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import UserCard from '../components/UserCard.jsx';
import { Card } from '../components/ui/Card.jsx';

const users = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com' },
  { id: 2, name: 'Niraj Bhattarai', email: 'niraj@example.com' },
  { id: 3, name: 'Maya Patel', email: 'maya@example.com' },
];

export default function Users() {
  const [search, setSearch] = useLocalStorage('users-search', '');
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === 'undefined' ? 0 : window.innerWidth,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="mt-1 text-muted">Viewport width: {viewportWidth}px</p>
        </div>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Search users
          <input
            className="min-w-64 rounded-card border border-line bg-surface px-3 py-2 text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      {visibleUsers.length === 0 ? (
        <Card className="text-muted">No users match your search.</Card>
      ) : (
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </ul>
      )}
    </section>
  );
}
