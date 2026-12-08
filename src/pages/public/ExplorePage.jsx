import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
} from 'lucide-react';
import { Button, EmptyState, LoadingState, NoteCard, SearchBar } from '../../components/ui';
import SetupBanner from '../../components/common/SetupBanner';
import { ACADEMIC_OPTIONS, isSupabaseConfigured } from '../../lib/config';

const INITIAL_FILTERS = {
  university: '',
  course: '',
  branch: '',
  semester: '',
  fileType: '',
  sort: 'latest',
};

/**
 * Public Explore Notes page with search, multi-criteria filtering, sorting,
 * grid/list layout toggle, and pagination controls.
 */
export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    ...INITIAL_FILTERS,
    sort: searchParams.get('sort') || 'latest',
  });
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [loading] = useState(false);

  // Real database records will populate this array once Phase 2 & 3 Supabase queries are wired.
  const notes = [];
  const totalPages = 1;
  const supabaseReady = isSupabaseConfigured();

  const handleSearchSubmit = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next);
    setPage(1);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleReset = () => {
    setSearchInput('');
    setFilters(INITIAL_FILTERS);
    setSearchParams({});
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Explore Study Notes</h1>
        <p className="mt-1 text-sm text-slate-600">
          Browse public educational materials shared by students across colleges and universities.
        </p>
      </div>

      {!supabaseReady && (
        <div className="mb-6">
          <SetupBanner feature="real-time note search and filtering" />
        </div>
      )}

      {/* Search and View Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="flex-1">
            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              onSubmit={handleSearchSubmit}
              placeholder="Search by title, subject, or keyword..."
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-md cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 rounded-md cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            <Button variant="outline" size="sm" leftIcon={RotateCcw} onClick={handleReset}>
              Reset
            </Button>
          </div>
        </div>

        {/* Filter Row */}
        <div className="pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            <Filter className="w-3.5 h-3.5" />
            Filters &amp; Sorting
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <input
              type="text"
              value={filters.university}
              onChange={(e) => handleFilterChange('university', e.target.value)}
              placeholder="University / College"
              aria-label="Filter by university"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />

            <select
              value={filters.course}
              onChange={(e) => handleFilterChange('course', e.target.value)}
              aria-label="Filter by course"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Courses</option>
              {ACADEMIC_OPTIONS.courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>

            <select
              value={filters.branch}
              onChange={(e) => handleFilterChange('branch', e.target.value)}
              aria-label="Filter by branch"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Branches</option>
              {ACADEMIC_OPTIONS.branches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>

            <select
              value={filters.semester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
              aria-label="Filter by semester"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Semesters</option>
              {ACADEMIC_OPTIONS.semesters.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>

            <select
              value={filters.fileType}
              onChange={(e) => handleFilterChange('fileType', e.target.value)}
              aria-label="Filter by file type"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">All Formats</option>
              {ACADEMIC_OPTIONS.fileTypes.map((type) => (
                <option key={type} value={type.toLowerCase()}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              aria-label="Sort results"
              className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="latest">Sort: Latest</option>
              <option value="downloads">Sort: Most Downloaded</option>
              <option value="rating">Sort: Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-6">
        {loading ? (
          <LoadingState variant="cards" count={6} />
        ) : notes.length === 0 ? (
          <EmptyState
            icon={Database}
            title={
              supabaseReady
                ? 'No matching notes found'
                : 'Database connection pending (Phase 2 & 3)'
            }
            description={
              supabaseReady
                ? 'No public notes match your current search or filters.'
                : 'Search and filter controls are ready. Public notes from Supabase will load here after database tables and note uploads are connected.'
            }
            action={
              <div className="flex flex-wrap gap-3 justify-center">
                <Button variant="outline" onClick={handleReset}>
                  Clear Filters
                </Button>
                <Link to="/dashboard/upload">
                  <Button variant="primary">Upload Notes</Button>
                </Link>
              </div>
            }
          />
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
                : 'space-y-4'
            }
          >
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} view={viewMode} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
        <p className="text-sm text-slate-500">
          Page <span className="font-medium text-slate-900">{page}</span> of{' '}
          <span className="font-medium text-slate-900">{totalPages}</span>
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={ChevronLeft}
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            rightIcon={ChevronRight}
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
