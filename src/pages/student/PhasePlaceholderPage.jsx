import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { Badge, Button, EmptyState } from '../../components/ui';

/**
 * Honest placeholder view for student workspace routes scheduled in Phases 2–5.
 */
export default function PhasePlaceholderPage({ title, phase, description }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-600 mt-0.5">{description}</p>
        </div>
        <Badge tone="blue">Scheduled: {phase}</Badge>
      </div>

      <EmptyState
        icon={Layers}
        title={`${title} is ready for ${phase}`}
        description="In Phase 1, the navigation route and dashboard shell are in place. Full database, storage, and AI integration for this module will be implemented in the upcoming phase."
        action={
          <Link to="/dashboard">
            <Button variant="outline">Back to Dashboard Overview</Button>
          </Link>
        }
      />
    </div>
  );
}
