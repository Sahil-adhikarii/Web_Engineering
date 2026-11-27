import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';

const BuildInfoPanel = lazy(() => import('../components/BuildInfoPanel.jsx'));

export default function Home() {
  const [showBuildInfo, setShowBuildInfo] = useState(false);

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-6 rounded-card border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-xl">
          <p className="mb-2 font-medium text-primary">Modern frontend engineering</p>
          <h1 className="text-4xl font-bold md:text-5xl">Frontend Lab</h1>
          <p className="mt-4 text-lg text-muted">React 19, React Router, Context, custom hooks, and a responsive design system.</p>
        </div>
        <img
          className="aspect-[3/2] w-full max-w-md rounded-card object-cover md:w-[26rem]"
          src="/hero-800.webp"
          srcSet="/hero-480.webp 480w,
                  /hero-800.webp 800w,
                  /hero-1200.webp 1200w"
          sizes="(min-width: 64rem) 1024px, 100vw"
          width="1200"
          height="800"
          fetchPriority="high"
          alt="Developer workspace with laptop"
        />
        <Link to="/users">
          <Button>Explore users</Button>
        </Link>
      </div>
      <div className="space-y-3">
        <Button
          type="button"
          variant="ghost"
          aria-expanded={showBuildInfo}
          onClick={() => setShowBuildInfo((visible) => !visible)}
        >
          {showBuildInfo ? 'Hide build details' : 'Show build details'}
        </Button>
        {showBuildInfo && (
          <Suspense fallback={<p role="status">Loading build details…</p>}>
            <BuildInfoPanel />
          </Suspense>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
        <Card>
          <h2 className="text-xl font-semibold">Flexbox</h2>
          <p className="mt-2 text-muted">Navigation and content alignment on one axis.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Grid</h2>
          <p className="mt-2 text-muted">Responsive, two-dimensional page and card layouts.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Tokens</h2>
          <p className="mt-2 text-muted">Shared CSS variables power light and dark themes.</p>
        </Card>
      </div>
    </section>
  );
}
