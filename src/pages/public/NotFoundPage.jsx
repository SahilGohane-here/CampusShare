import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { Button } from '../../components/ui';

/**
 * Fallback 404 page for unmatched routes.
 */
export default function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-semibold text-blue-800 uppercase tracking-wider">404 Error</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you requested does not exist or may have been moved.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button leftIcon={Home}>Go Home</Button>
        </Link>
        <Link to="/explore">
          <Button variant="outline" leftIcon={Search}>
            Explore Notes
          </Button>
        </Link>
      </div>
    </div>
  );
}
