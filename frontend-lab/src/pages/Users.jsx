import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { useCreateUser, useUsers } from '../hooks/useUsers.js';
import { useUiStore } from '../store/ui.js';

export default function Users() {
  const { data: users = [], isPending, isError, error, refetch, isFetching } = useUsers();
  const createUserMutation = useCreateUser();
  const search = useUiStore((state) => state.search);
  const setSearch = useUiStore((state) => state.setSearch);
  const view = useUiStore((state) => state.view);
  const setView = useUiStore((state) => state.setView);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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

  const handleSubmit = (event) => {
    event.preventDefault();
    createUserMutation.mutate(
      { name: name.trim(), email: email.trim() },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      },
    );
  };

  if (isPending) {
    return (
      <section aria-busy="true" aria-label="Loading users" className="min-h-96 space-y-4">
        <div className="h-10 w-40 animate-pulse rounded-card bg-line" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <Card key={item} className="h-24 animate-pulse">
              <span className="sr-only">Loading user</span>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="space-y-2">
        Failed to load users: {error.message}{' '}
        <Button type="button" variant="ghost" onClick={() => refetch()}>
          Retry
        </Button>
      </p>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="mt-1 text-muted">
            Viewport width: {viewportWidth}px{isFetching ? ' · Refreshing…' : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <label className="flex flex-col gap-1 text-sm font-medium">
            Search users
            <input
              className="min-w-64 rounded-card border border-line bg-surface px-3 py-2 text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <Button
            type="button"
            variant={view === 'grid' ? 'primary' : 'ghost'}
            onClick={() => setView('grid')}
          >
            Grid
          </Button>
          <Button
            type="button"
            variant={view === 'list' ? 'primary' : 'ghost'}
            onClick={() => setView('list')}
          >
            List
          </Button>
        </div>
      </div>

      <Card className="space-y-3">
        <h2 className="text-xl font-semibold">Add user</h2>
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
          <input
            required
            aria-label="Name"
            placeholder="Name"
            className="flex-1 rounded-card border border-line bg-surface px-3 py-2 text-fg"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            required
            type="email"
            aria-label="Email"
            placeholder="Email"
            className="flex-1 rounded-card border border-line bg-surface px-3 py-2 text-fg"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit" disabled={createUserMutation.isPending}>
            {createUserMutation.isPending ? 'Adding…' : 'Add user'}
          </Button>
        </form>
        {createUserMutation.isError && (
          <p role="alert" className="text-red-600">
            Failed to add user: {createUserMutation.error.message}
          </p>
        )}
      </Card>

      {visibleUsers.length === 0 ? (
        <Card className="text-muted">No users match your search.</Card>
      ) : (
        <ul className={view === 'grid'
          ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid grid-cols-1 gap-4'}>
          {visibleUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </ul>
      )}
    </section>
  );
}
