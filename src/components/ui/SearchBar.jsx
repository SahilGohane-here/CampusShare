import { Search, X } from 'lucide-react';
import Button from './Button';

/**
 * Reusable search bar with optional submit button and clear action.
 */
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search notes by title, subject, university, or keyword...',
  showButton = true,
  buttonLabel = 'Search',
  className = '',
  size = 'md',
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  const inputHeight = size === 'lg' ? 'py-3 pl-11 pr-10 text-base' : 'py-2.5 pl-10 pr-9 text-sm';

  return (
    <form onSubmit={handleFormSubmit} className={`flex items-center gap-2 w-full ${className}`}>
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search study notes"
          className={`w-full bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition ${inputHeight}`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {showButton && (
        <Button type="submit" size={size === 'lg' ? 'lg' : 'md'}>
          {buttonLabel}
        </Button>
      )}
    </form>
  );
}
