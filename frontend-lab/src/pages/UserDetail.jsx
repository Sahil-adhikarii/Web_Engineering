import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';

const users = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com' },
  { id: 2, name: 'Niraj Bhattarai', email: 'niraj@example.com' },
  { id: 3, name: 'Maya Patel', email: 'maya@example.com' },
];

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((item) => item.id === Number(id));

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
