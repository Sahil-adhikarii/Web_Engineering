import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl">
      <Card className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
        <Link to="/"><Button>Return home</Button></Link>
      </Card>
    </section>
  );
}
