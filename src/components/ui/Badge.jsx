const TONE_CLASSES = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  blue: 'bg-blue-50 text-blue-800 border-blue-200',
  ai: 'bg-violet-50 text-violet-700 border-violet-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
};

/**
 * Small status, category, or file-type badge.
 */
export default function Badge({ children, tone = 'neutral', className = '' }) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
