import { Link } from 'react-router-dom';
import { BookOpen, Sparkles } from 'lucide-react';

/**
 * Application footer with platform navigation and academic project links.
 */
export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-800 text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900 text-base">
                CampusShare <span className="text-violet-700">AI</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-600 max-w-md leading-relaxed">
              Learn Together. Share Knowledge. Study Smarter. A centralized educational platform
              built for college and university students across India to share notes and study
              with AI-powered tools.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/explore" className="hover:text-blue-800 transition-colors">
                  Explore Notes
                </Link>
              </li>
              <li>
                <Link to="/dashboard/upload" className="hover:text-blue-800 transition-colors">
                  Upload Study Material
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-800 transition-colors">
                  About CampusShare AI
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-800 transition-colors">
                  Student Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-violet-600" />
              AI Study Tools
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  to="/dashboard/ai-assistant"
                  className="hover:text-violet-700 transition-colors"
                >
                  PDF Summarizer
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/ai-assistant"
                  className="hover:text-violet-700 transition-colors"
                >
                  Chat with Your Notes
                </Link>
              </li>
              <li>
                <Link to="/dashboard/ai-quiz" className="hover:text-violet-700 transition-colors">
                  AI MCQ Generator
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/ai-assistant"
                  className="hover:text-violet-700 transition-colors"
                >
                  Concept Explainer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CampusShare AI. Built for collaborative student learning.</p>
          <p>React • Tailwind CSS • Supabase • Google Gemini</p>
        </div>
      </div>
    </footer>
  );
}
