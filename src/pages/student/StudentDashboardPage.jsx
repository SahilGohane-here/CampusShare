import { Link } from 'react-router-dom';
import {
  Activity,
  Bookmark,
  BrainCircuit,
  Download,
  FolderUp,
  Sparkles,
  Upload,
} from 'lucide-react';
import { Badge, Button, EmptyState } from '../../components/ui';
import SetupBanner from '../../components/common/SetupBanner';
import { isSupabaseConfigured } from '../../lib/config';

/**
 * Student Dashboard shell displaying overview metrics, quick actions,
 * and sections for uploads, popular notes, and AI activity.
 */
export default function StudentDashboardPage() {
  const supabaseReady = isSupabaseConfigured();

  const metrics = [
    { label: 'Total Uploads', value: supabaseReady ? '0' : '--', icon: FolderUp, tone: 'blue' },
    { label: 'Total Downloads Received', value: supabaseReady ? '0' : '--', icon: Download, tone: 'blue' },
    { label: 'Saved Bookmarks', value: supabaseReady ? '0' : '--', icon: Bookmark, tone: 'blue' },
    { label: 'AI Study Sessions', value: supabaseReady ? '0' : '--', icon: Sparkles, tone: 'ai' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Track your uploaded study notes, downloads, bookmarks, and AI study tools.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/dashboard/upload">
            <Button leftIcon={Upload}>Upload Notes</Button>
          </Link>
          <Link to="/dashboard/ai-assistant">
            <Button variant="ai" leftIcon={Sparkles}>
              AI Assistant
            </Button>
          </Link>
        </div>
      </div>

      {!supabaseReady && (
        <SetupBanner feature="authenticated student metrics, uploads, and AI history" />
      )}

      {/* Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((item) => {
          const Icon = item.icon;
          const isAi = item.tone === 'ai';
          return (
            <div
              key={item.label}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{item.value}</p>
              </div>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isAi ? 'bg-violet-50 text-violet-700' : 'bg-blue-50 text-blue-800'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <h3 className="text-base font-semibold text-slate-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link
            to="/dashboard/upload"
            className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 transition flex items-center gap-3"
          >
            <Upload className="w-5 h-5 text-blue-800" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Upload Material</p>
              <p className="text-xs text-slate-500">PDF, DOC, DOCX</p>
            </div>
          </Link>
          <Link
            to="/dashboard/ai-assistant"
            className="p-4 rounded-xl border border-slate-200 hover:border-violet-300 hover:bg-violet-50/40 transition flex items-center gap-3"
          >
            <Sparkles className="w-5 h-5 text-violet-700" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Summarize &amp; Chat</p>
              <p className="text-xs text-slate-500">Gemini AI Assistant</p>
            </div>
          </Link>
          <Link
            to="/dashboard/ai-quiz"
            className="p-4 rounded-xl border border-slate-200 hover:border-violet-300 hover:bg-violet-50/40 transition flex items-center gap-3"
          >
            <BrainCircuit className="w-5 h-5 text-violet-700" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Generate Quiz</p>
              <p className="text-xs text-slate-500">Practice MCQs</p>
            </div>
          </Link>
          <Link
            to="/explore"
            className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 transition flex items-center gap-3"
          >
            <Bookmark className="w-5 h-5 text-blue-800" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Browse Notes</p>
              <p className="text-xs text-slate-500">Public repository</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Uploads & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">Recent Uploads</h3>
            <Badge tone="neutral">Phase 3</Badge>
          </div>
          <EmptyState
            icon={FolderUp}
            title="No uploads yet"
            description="Once Supabase Auth & Storage are connected in Phase 2–3, your uploaded documents will appear here."
          />
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-900">Recent Activity &amp; AI History</h3>
            <Badge tone="ai">Phase 2–4</Badge>
          </div>
          <EmptyState
            icon={Activity}
            title="No recent activity recorded"
            description="Your recent downloads, bookmarks, reviews, and AI study conversations will be tracked here."
          />
        </section>
      </div>
    </div>
  );
}
