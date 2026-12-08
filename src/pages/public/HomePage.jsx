import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Database,
  Download,
  FileText,
  GraduationCap,
  Lightbulb,
  MessageSquareText,
  Search,
  Sparkles,
  TrendingUp,
  UploadCloud,
  Users,
} from 'lucide-react';
import { Badge, Button, EmptyState, SearchBar } from '../../components/ui';
import SetupBanner from '../../components/common/SetupBanner';
import { ACADEMIC_OPTIONS, isSupabaseConfigured } from '../../lib/config';

const FEATURED_AI_TOOLS = [
  {
    title: 'PDF Summarizer',
    description:
      'Generate clear, structured summaries, key definitions, and chapter-wise revision notes from long PDFs.',
    icon: FileText,
    to: '/dashboard/ai-assistant',
  },
  {
    title: 'Chat with Your Notes',
    description:
      'Ask follow-up questions grounded directly in your uploaded study material using document retrieval.',
    icon: MessageSquareText,
    to: '/dashboard/ai-assistant',
  },
  {
    title: 'AI MCQ Generator',
    description:
      'Create interactive practice quizzes with difficulty levels, instant scoring, and answer explanations.',
    icon: BrainCircuit,
    to: '/dashboard/ai-quiz',
  },
  {
    title: 'Concept Explainer',
    description:
      'Break down complex technical topics into beginner-friendly explanations with practical examples.',
    icon: Lightbulb,
    to: '/dashboard/ai-assistant',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Upload & Organize',
    description:
      'Students upload verified PDF, DOC, or DOCX study notes tagged by university, course, branch, semester, and subject.',
    icon: UploadCloud,
  },
  {
    step: '02',
    title: 'Discover & Preview',
    description:
      'Search across campuses, filter by semester or subject, preview supported documents, bookmark favorites, and download.',
    icon: Search,
  },
  {
    step: '03',
    title: 'Study Smarter with AI',
    description:
      'Use Gemini-powered summarization, document Q&A, concept explanations, and MCQ practice quizzes to prepare faster.',
    icon: Sparkles,
  },
];

/**
 * Public landing page for CampusShare AI.
 */
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const supabaseReady = isSupabaseConfigured();

  const handleHeroSearch = (query) => {
    const trimmed = query.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  const platformStats = [
    { label: 'Study Notes Shared', value: supabaseReady ? '0' : '--', icon: FileText },
    { label: 'Registered Students', value: supabaseReady ? '0' : '--', icon: Users },
    { label: 'Resource Downloads', value: supabaseReady ? '0' : '--', icon: Download },
    { label: 'Subjects Covered', value: `${ACADEMIC_OPTIONS.popularSubjects.length}+`, icon: GraduationCap },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <Badge tone="ai" className="mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Student Learning Platform
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Learn Together. Share Knowledge.{' '}
              <span className="text-blue-800">Study Smarter.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              CampusShare AI helps college and university students across India share organized
              study notes, preview documents, and turn raw lecture PDFs into summaries, Q&amp;A,
              and practice quizzes.
            </p>

            <div className="mt-8 max-w-2xl mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleHeroSearch}
                size="lg"
                placeholder="Search notes by subject (e.g., DBMS, Operating Systems, Data Structures)..."
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link to="/explore">
                <Button size="lg" rightIcon={ArrowRight}>
                  Explore Notes
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>

          {/* Real Database Statistics Bar */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {platformStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-slate-500">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {!supabaseReady && (
            <div className="mt-6">
              <SetupBanner feature="live platform statistics and recent notes" />
            </div>
          )}
        </div>
      </section>

      {/* Popular Subjects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Popular Subjects</h2>
            <p className="mt-1 text-sm text-slate-600">
              Jump straight into commonly searched university subjects.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-medium text-blue-800 hover:underline inline-flex items-center gap-1"
          >
            Browse all subjects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACADEMIC_OPTIONS.popularSubjects.map((subject) => (
            <Link
              key={subject.code}
              to={`/explore?q=${encodeURIComponent(subject.name)}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center font-bold text-xs shrink-0">
                  {subject.code}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-800 truncate">
                    {subject.name}
                  </h3>
                  <p className="text-xs text-slate-500">{subject.countLabel}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Uploaded & Trending Resources */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-12">
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-800" />
              <h2 className="text-2xl font-bold text-slate-900">Recently Uploaded Notes</h2>
            </div>
            <Link to="/explore?sort=latest" className="text-sm font-medium text-blue-800 hover:underline">
              View latest
            </Link>
          </div>
          <EmptyState
            icon={Database}
            title="No database notes loaded yet"
            description="Once Supabase PostgreSQL is connected in Phase 2 & Phase 3, recently uploaded student notes will appear here automatically."
            action={
              <Link to="/explore">
                <Button variant="outline">Go to Explore Notes</Button>
              </Link>
            }
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-800" />
              <h2 className="text-2xl font-bold text-slate-900">Trending Resources</h2>
            </div>
            <Link to="/explore?sort=downloads" className="text-sm font-medium text-blue-800 hover:underline">
              Most downloaded
            </Link>
          </div>
          <EmptyState
            icon={TrendingUp}
            title="Trending resources await live downloads"
            description="Resources with the highest downloads and student ratings from the database will be ranked here."
          />
        </div>
      </section>

      {/* Featured AI Tools */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <Badge tone="ai" className="mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Powered by Google Gemini
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              AI Study Tools Built for Exam Preparation
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Turn dense lecture handouts and reference PDFs into interactive study companions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_AI_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.title}
                  to={tool.to}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-violet-300 hover:bg-violet-50/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-slate-900 group-hover:text-violet-800">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
                    Open tool <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How CampusShare AI Works</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Three simple steps from scattered classroom files to organized AI-assisted learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-2xl p-6 relative"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-slate-200">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-900 rounded-2xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">Ready to share notes with your peers?</h3>
            <p className="mt-1.5 text-sm sm:text-base text-blue-100 max-w-xl">
              Create your student account to upload PDFs, bookmark resources, and unlock Gemini AI study tools.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-blue-100">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Free for students
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> PDF, DOC &amp; DOCX support
              </span>
            </div>
          </div>
          <Link to="/register" className="shrink-0">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
              Create Student Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
