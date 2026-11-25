import { useAuth } from '../context/AuthContext.jsx';
import { Card } from '../components/ui/Card.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      <Card className="space-y-2">
        <p className="text-xl font-semibold">{user.name}</p>
        <p className="text-muted">{user.email}</p>
      </Card>
    </section>
  );
}
