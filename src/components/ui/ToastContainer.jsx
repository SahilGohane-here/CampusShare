import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useNotification } from '../../contexts/NotificationContext';

const ICONS = {
  success: { icon: CheckCircle2, color: 'text-emerald-600' },
  error: { icon: AlertCircle, color: 'text-red-600' },
  info: { icon: Info, color: 'text-blue-600' },
};

/**
 * Floating toast container rendering active application notifications.
 */
export default function ToastContainer() {
  const { notifications, dismissNotification } = useNotification();

  if (notifications.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {notifications.map((item) => {
        const config = ICONS[item.type] || ICONS.info;
        const Icon = config.icon;
        return (
          <div
            key={item.id}
            className="pointer-events-auto bg-white border border-slate-200 rounded-xl shadow-lg p-4 flex items-start gap-3"
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.color}`} />
            <div className="flex-1 min-w-0">
              {item.title && <p className="text-sm font-semibold text-slate-900">{item.title}</p>}
              {item.message && <p className="text-xs text-slate-600 mt-0.5">{item.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissNotification(item.id)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
