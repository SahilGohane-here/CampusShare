import { Link } from 'react-router-dom';
import { Bookmark, Download, Eye, FileText, Star, User } from 'lucide-react';
import Badge from './Badge';

/**
 * Reusable card for displaying an educational note in either grid or list layout.
 */
export default function NoteCard({
  note,
  view = 'grid',
  isBookmarked = false,
  onToggleBookmark,
}) {
  const {
    id,
    title,
    description,
    subject,
    university_name: universityName,
    branch,
    semester,
    file_type: fileType,
    views_count: viewsCount = 0,
    downloads_count: downloadsCount = 0,
    average_rating: averageRating,
    uploader_name: uploaderName,
    created_at: createdAt,
  } = note;

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  const isList = view === 'list';

  return (
    <article
      className={`bg-white border border-slate-200 rounded-xl shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-150 flex ${
        isList ? 'flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5' : 'flex-col p-5'
      }`}
    >
      <div className={isList ? 'flex-1 min-w-0' : 'flex-1'}>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {fileType && (
              <Badge tone="blue">
                <FileText className="w-3 h-3" />
                {fileType.toUpperCase()}
              </Badge>
            )}
            {subject && <Badge tone="neutral">{subject}</Badge>}
          </div>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark note'}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                isBookmarked
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <Link to={`/notes/${id}`} className="group block">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-800 transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>

        {description && (
          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{description}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          {universityName && <span>{universityName}</span>}
          {branch && <span>• {branch}</span>}
          {semester && <span>• {semester}</span>}
        </div>
      </div>

      <div
        className={`${
          isList
            ? 'flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0'
            : 'mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2'
        }`}
      >
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1" title="Views">
            <Eye className="w-3.5 h-3.5" />
            {viewsCount}
          </span>
          <span className="inline-flex items-center gap-1" title="Downloads">
            <Download className="w-3.5 h-3.5" />
            {downloadsCount}
          </span>
          {averageRating !== undefined && averageRating !== null && (
            <span className="inline-flex items-center gap-1 text-amber-600 font-medium" title="Rating">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              {Number(averageRating).toFixed(1)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          {uploaderName && (
            <span className="inline-flex items-center gap-1 truncate max-w-32">
              <User className="w-3.5 h-3.5 shrink-0" />
              {uploaderName}
            </span>
          )}
          {formattedDate && <span>{formattedDate}</span>}
        </div>
      </div>
    </article>
  );
}
