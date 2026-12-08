import { FileSearch } from 'lucide-react';

/**
 * Reusable empty state panel for pages with no records or search matches.
 */
export default function EmptyState({
  icon: Icon = FileSearch,
  title = 'No resources found',
  description = 'Try adjusting your search or filter criteria, or check back later.',
  action,
  className = '',
}) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-2xl py-12 px-6 text-center flex flex-col items-center justify-center ${className}`}
    >
      <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-500 max-w-md leading-relaxed">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
