import { Link } from 'react-router-dom';
import { Card } from './ui/Card.jsx';

export default function UserCard({ user }) {
  return (
    <Card className="h-full p-0">
      <Link
        to={`/users/${user.id}`}
        className="flex h-full flex-col gap-1 rounded-card p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <strong className="text-fg">{user.name}</strong>
        <span className="text-muted">{user.email}</span>
      </Link>
    </Card>
  );
}
