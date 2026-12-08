/**
 * Application runtime configuration read from Vite environment variables.
 * Only non-secret public variables (VITE_*) are exposed to the frontend.
 */

export const APP_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'CampusShare AI',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  maxUploadSizeMb: Number(import.meta.env.VITE_MAX_UPLOAD_SIZE_MB) || 10,
};

/**
 * Checks whether Supabase frontend credentials are configured with real values.
 * @returns {boolean}
 */
export function isSupabaseConfigured() {
  const { supabaseUrl, supabaseAnonKey } = APP_CONFIG;
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes('your-project-id') &&
      !supabaseAnonKey.includes('your-supabase-anon-key')
  );
}

/**
 * Academic metadata options used across search filters and forms.
 * Note: In Phase 5, categories management will also allow dynamic admin-managed subjects/branches/courses.
 */
export const ACADEMIC_OPTIONS = {
  courses: ['B.Tech / B.E.', 'BCA', 'B.Sc', 'M.Tech', 'MCA', 'MBA', 'B.Com', 'BA'],
  branches: [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Data Science & AI',
    'General / Other',
  ],
  semesters: [
    'Semester 1',
    'Semester 2',
    'Semester 3',
    'Semester 4',
    'Semester 5',
    'Semester 6',
    'Semester 7',
    'Semester 8',
  ],
  fileTypes: ['PDF', 'DOC', 'DOCX'],
  popularSubjects: [
    { name: 'Data Structures & Algorithms', code: 'DSA', countLabel: 'Core CS' },
    { name: 'Database Management Systems', code: 'DBMS', countLabel: 'Core CS' },
    { name: 'Operating Systems', code: 'OS', countLabel: 'Core CS' },
    { name: 'Computer Networks', code: 'CN', countLabel: 'Core CS' },
    { name: 'Machine Learning', code: 'ML', countLabel: 'AI & DS' },
    { name: 'Engineering Mathematics', code: 'MATH', countLabel: 'Foundation' },
  ],
};
