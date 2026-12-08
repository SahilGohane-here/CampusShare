import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Bell, Menu, Upload } from 'lucide-react';
import Sidebar from '../components/common/Sidebar';
import Button from '../components/ui/Button';

/**
 * Responsive dashboard shell with collapsible sidebar and top utility bar.
 */
export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-semibold text-slate-900">
                Student Dashboard
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Manage your notes, bookmarks, and AI study sessions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/dashboard/upload">
              <Button variant="primary" size="sm" leftIcon={Upload}>
                <span className="hidden sm:inline">Upload Notes</span>
                <span className="sm:hidden">Upload</span>
              </Button>
            </Link>
            <Link
              to="/dashboard/activity"
              aria-label="Recent activity"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200"
            >
              <Bell className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="text-xs font-medium text-blue-800 hover:underline px-2 hidden sm:inline"
            >
              Sign In
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
