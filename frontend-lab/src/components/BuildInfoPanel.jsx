import { Card } from './ui/Card.jsx';

export default function BuildInfoPanel() {
  return (
    <Card className="space-y-2">
      <h2 className="text-xl font-semibold">How this app is built</h2>
      <p className="text-muted">
        Vite serves native ES modules during development and creates optimized,
        content-hashed chunks for production. Pages load on demand, and the
        React runtime is grouped into a reusable vendor chunk.
      </p>
    </Card>
  );
}
