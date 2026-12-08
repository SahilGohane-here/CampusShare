import { Alert } from '../ui';
import { isSupabaseConfigured } from '../../lib/config';

/**
 * Displays a clear configuration notice whenever Supabase environment variables
 * have not been set up yet (e.g., during Phase 1 before Phase 2 backend setup).
 */
export default function SetupBanner({ feature = 'live database & authentication' }) {
  if (isSupabaseConfigured()) return null;

  return (
    <Alert type="warning" title="Backend Setup Required (Phase 2)">
      <span>
        Supabase is not configured yet, so <strong>{feature}</strong> will connect once you add{' '}
        <code className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs">
          VITE_SUPABASE_URL
        </code>{' '}
        and{' '}
        <code className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs">
          VITE_SUPABASE_ANON_KEY
        </code>{' '}
        in <code className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs">.env</code>.
      </span>
    </Alert>
  );
}
