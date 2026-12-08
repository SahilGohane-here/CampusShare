import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Alert, Button } from '../../components/ui';
import SetupBanner from '../../components/common/SetupBanner';
import { ACADEMIC_OPTIONS, isSupabaseConfigured } from '../../lib/config';
import { useNotification } from '../../contexts/NotificationContext';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  collegeOrUniversity: '',
  course: '',
  branch: '',
  semester: '',
};

/**
 * Student Registration page collecting academic profile details.
 */
export default function RegisterPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { notify } = useNotification();
  const supabaseReady = isSupabaseConfigured();

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    if (!form.fullName.trim()) return 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) return 'Please enter a valid email address.';
    if (form.password.length < 6) return 'Password must be at least 6 characters long.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    if (!form.collegeOrUniversity.trim()) return 'Please enter your college or university name.';
    if (!form.course) return 'Please select your course.';
    if (!form.branch) return 'Please select your branch.';
    if (!form.semester) return 'Please select your current semester.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');

    if (!supabaseReady) {
      setError(
        'Registration requires Supabase Authentication (Phase 2). Form validation passed—connect Supabase in Phase 2 to create real student accounts.'
      );
      return;
    }

    setLoading(true);
    try {
      notify({
        type: 'info',
        title: 'Phase 2 Required',
        message: 'Supabase Auth sign-up will be wired in Phase 2.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Create Your Student Account</h1>
          <p className="mt-1 text-sm text-slate-600">
            Join students across India sharing study notes and learning with AI.
          </p>
        </div>

        {!supabaseReady && (
          <div className="mb-5">
            <SetupBanner feature="student account registration" />
          </div>
        )}

        {error && (
          <Alert type="error" className="mb-5">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@college.edu"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="reg-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-700 mb-1.5">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-college" className="block text-sm font-medium text-slate-700 mb-1.5">
              College or University
            </label>
            <input
              id="reg-college"
              type="text"
              value={form.collegeOrUniversity}
              onChange={(e) => updateField('collegeOrUniversity', e.target.value)}
              placeholder="e.g., Anna University, VTU, Mumbai University"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="reg-course" className="block text-sm font-medium text-slate-700 mb-1.5">
                Course
              </label>
              <select
                id="reg-course"
                value={form.course}
                onChange={(e) => updateField('course', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Select Course</option>
                {ACADEMIC_OPTIONS.courses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="reg-branch" className="block text-sm font-medium text-slate-700 mb-1.5">
                Branch
              </label>
              <select
                id="reg-branch"
                value={form.branch}
                onChange={(e) => updateField('branch', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Select Branch</option>
                {ACADEMIC_OPTIONS.branches.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="reg-sem" className="block text-sm font-medium text-slate-700 mb-1.5">
                Semester
              </label>
              <select
                id="reg-sem"
                value={form.semester}
                onChange={(e) => updateField('semester', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Select Semester</option>
                {ACADEMIC_OPTIONS.semesters.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-800 hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
