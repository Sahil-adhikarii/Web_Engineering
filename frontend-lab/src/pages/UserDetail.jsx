import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { useUser } from '../hooks/useUsers.js';

export default function UserDetail() {
  const { id } = useParams();
  const { data: user, isPending, isError, error, refetch } = useUser(id);

  if (isPending) return <p role="status">Loading user…</p>;

  if (isError) {
    return (
      <section className="space-y-4">
        <p role="alert">Failed to load user: {error.message}</p>
        <div className="flex gap-2">
          <Button type="button" onClick={() => refetch()}>Retry</Button>
          <Link to="/users"><Button variant="ghost">Back to users</Button></Link>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="space-y-4">
        <h1>User not found</h1>
        <Link to="/users"><Button variant="ghost">Back to users</Button></Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <Card className="space-y-2">
        <h1 className="text-3xl font-bold">{user.name}</h1>
        <p className="text-muted">{user.email}</p>
      </Card>
      <Link to="/users"><Button variant="ghost">Back to users</Button></Link>
    </section>
  );
}
