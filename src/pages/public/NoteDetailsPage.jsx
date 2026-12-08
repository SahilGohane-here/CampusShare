import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Database,
  Download,
  FileText,
  Flag,
  Share2,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, EmptyState } from '../../components/ui';
import SetupBanner from '../../components/common/SetupBanner';
import { isSupabaseConfigured } from '../../lib/config';
import { useNotification } from '../../contexts/NotificationContext';

/**
 * Public Note Details page displaying metadata, preview container, reviews, and actions.
 */
export default function NoteDetailsPage() {
  const { id } = useParams();
  const { notify } = useNotification();
  const supabaseReady = isSupabaseConfigured();

  // Will be fetched from Supabase in Phase 3.
  const note = null;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify({
        type: 'success',
        title: 'Link copied',
        message: 'Shareable note link copied to clipboard.',
      });
    } catch {
      notify({
        type: 'info',
        title: 'Share Link',
        message: window.location.href,
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-800"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore Notes
        </Link>
        <Badge tone="neutral">Note ID: {id}</Badge>
      </div>

      {!supabaseReady && (
        <div className="mb-6">
          <SetupBanner feature="note details, document preview, and reviews" />
        </div>
      )}

      {!note ? (
        <EmptyState
          icon={Database}
          title={supabaseReady ? 'Note not found' : 'Note record awaits Supabase connection'}
          description="In Phase 3, this page will load the full document metadata, PDF/DOCX preview, download counter, bookmarking, rating/reviews, and AI Study Tools integration for the selected note."
          action={
            <div className="flex flex-wrap gap-3 justify-center">
              <Button variant="outline" leftIcon={Share2} onClick={handleCopyShareLink}>
                Copy Page Link
              </Button>
              <Link to="/explore">
                <Button variant="primary">Browse Explore Page</Button>
              </Link>
            </div>
          }
        />
      ) : null}

      {/* Layout Blueprint Reference for Phase 3 */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 opacity-90">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-700" />
              Document Preview Area
            </h2>
            <Badge tone="blue">PDF.js / Mammoth.js</Badge>
          </div>
          <div className="h-56 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-sm text-slate-500 px-4 text-center">
            Integrated PDF preview and DOCX text preview will render here when a real document is loaded.
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Resource Actions</h2>
          <Button className="w-full" leftIcon={Download} disabled>
            Download Original File
          </Button>
          <Button variant="outline" className="w-full" leftIcon={Bookmark} disabled>
            Bookmark Note
          </Button>
          <Button variant="ai" className="w-full" leftIcon={Sparkles} disabled>
            Open in AI Study Assistant
          </Button>
          <Button variant="ghost" className="w-full text-red-600" leftIcon={Flag} disabled>
            Report Inappropriate Content
          </Button>
        </div>
      </div>
    </div>
  );
}
