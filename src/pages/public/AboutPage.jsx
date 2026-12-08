import { Link } from 'react-router-dom';
import { BookOpen, Cpu, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Badge, Button } from '../../components/ui';

const FEATURES = [
  {
    title: 'Centralized Academic Repository',
    description:
      'Find and organize notes by university, college, course, branch, semester, and subject instead of digging through scattered chat groups.',
    icon: BookOpen,
  },
  {
    title: 'Document Preview & Downloads',
    description:
      'Integrated PDF preview via PDF.js, DOCX text extraction via Mammoth.js, and reliable original file downloads.',
    icon: Cpu,
  },
  {
    title: 'Gemini AI Study Assistant',
    description:
      'Summarize PDFs, chat with retrieved document chunks, explain tough concepts, generate revision notes, and practice MCQs.',
    icon: Sparkles,
  },
  {
    title: 'Moderation & Security',
    description:
      'Role-based access control, PostgreSQL Row Level Security (RLS), private note protection, and admin report review.',
    icon: ShieldCheck,
  },
];

/**
 * Public About page explaining CampusShare AI's purpose, benefits, and architecture.
 */
export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <Badge tone="blue" className="mb-3">
          About CampusShare AI
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          Built to Help College Students Learn Collaboratively
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Students across India often struggle to find structured study notes, question banks, and
          lecture summaries because materials stay fragmented across messaging apps and personal
          drives. CampusShare AI brings them into one searchable, AI-assisted platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-10">
        <div className="flex items-center gap-2.5 mb-4">
          <Users className="w-5 h-5 text-blue-800" />
          <h2 className="text-xl font-bold text-slate-900">How Students Benefit</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            Save hours before exams by summarizing lengthy reference PDFs into revision bullets.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            Discover peer notes from other colleges following similar university syllabi.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            Test understanding with AI-generated MCQs and detailed answer explanations.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            Keep private study materials secure or publish them for the broader campus community.
          </li>
        </ul>
      </div>

      <div className="text-center">
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/explore">
            <Button size="lg">Explore Public Notes</Button>
          </Link>
          <Link to="/register">
            <Button variant="outline" size="lg">
              Create Student Account
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
