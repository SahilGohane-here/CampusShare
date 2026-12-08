import { Link, NavLink } from 'react-router-dom';
import {
  Activity,
  Bookmark,
  BookOpen,
  BrainCircuit,
  Compass,
  FolderUp,
  HelpCircle,
  LayoutDashboard,
  Sparkles,
  Upload,
  User,
  X,
} from 'lucide-react';

const STUDENT_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/upload', label: 'Upload Notes', icon: Upload },
  { to: '/dashboard/my-uploads', label: 'My Uploads', icon: FolderUp },
  { to: '/dashboard/bookmarks', label: 'My Bookmarks', icon: Bookmark },
  { to: '/dashboard/ai-assistant', label: 'AI Study Assistant', icon: Sparkles, isAi: true },
  { to: '/dashboard/ai-quiz', label: 'AI Quiz Generator', icon: BrainCircuit, isAi: true },
  { to: '/dashboard/activity', label: 'My Activity', icon: Activity },
  { to: '/dashboard/profile', label: 'My Profile', icon: User },
];

/**
 * Dashboard sidebar navigation, collapsible on mobile and fixed on desktop.
 */
export default function Sidebar({ isOpen, onClose }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-800 border border-blue-100'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 shrink-0">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-800 text-white flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-900 text-sm tracking-tight">
            CampusShare <span className="text-violet-700">AI</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Student Workspace
          </p>
          <nav className="space-y-1" aria-label="Student dashboard navigation">
            {STUDENT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={linkClass}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${item.isAi ? 'text-violet-600' : ''}`}
                  />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Discover
          </p>
          <nav className="space-y-1">
            <Link
              to="/explore"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Public Notes</span>
            </Link>
            <Link
              to="/about"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              <HelpCircle className="w-4 h-4" />
              <span>About Platform</span>
            </Link>
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 bg-slate-50/70">
        <div className="rounded-xl bg-violet-50 border border-violet-100 p-3">
          <p className="text-xs font-semibold text-violet-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-600" />
            AI Study Suite
          </p>
          <p className="mt-1 text-xs text-violet-700 leading-relaxed">
            Summarize notes, ask questions, and practice MCQs with Gemini AI.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
