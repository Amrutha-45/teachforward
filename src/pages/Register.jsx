import { Link, useSearchParams } from 'react-router-dom';
import Alert from '../components/Alert';
import FormField from '../components/FormField';
import Honeypot from '../components/Honeypot';
import Logo from '../components/Logo';
import { SESSIONS, sessionTitle } from '../data/content';
import { useForm } from '../hooks/useForm';
import { validateRegistration } from '../lib/validation';
import { isSupabaseConfigured } from '../lib/supabase';

const EMPTY = { full_name: '', email: '', phone: '', institution: '', designation: '', session_id: '' };

export default function Register() {
  const [params] = useSearchParams();
  const requested = params.get('session');
  const preselected = SESSIONS.some((s) => s.id === requested) ? requested : '';
  const form = useForm({
    table: 'registrations',
    initialValues: { ...EMPTY, session_id: preselected },
    validate: validateRegistration,
    duplicateMessage: 'This email address is already registered for that session.',
  });
  const field = (name) => ({ name, value: form.values[name], error: form.errors[name], onChange: form.handleChange });

  return (
    <div className="bg-navy-50 py-12">
      <div className="container-page max-w-3xl">
        <div className="card fade-up sm:p-10">
          <Logo className="mx-auto h-28 sm:h-32" />
          <h1 className="mt-6 text-center text-3xl font-bold text-navy-800 sm:text-4xl">Register for a session</h1>
          <p className="mt-2 text-center">All fields are required.</p>

          {!isSupabaseConfigured && <div className="mt-6"><Alert>Online registration is not connected yet. Submissions will not be saved.</Alert></div>}

          {form.status === 'success' ? (
            <div className="mt-8 text-center">
              <Alert type="success"><strong>Registration received.</strong> Your details have been saved and your status is pending.</Alert>
              {form.submitted && (
                <dl className="mt-5 grid gap-3 rounded-xl bg-navy-50 p-5 text-left text-sm sm:grid-cols-2">
                  <div><dt className="font-bold text-navy-800">Participant</dt><dd>{form.submitted.full_name}</dd></div>
                  <div><dt className="font-bold text-navy-800">Email</dt><dd>{form.submitted.email}</dd></div>
                  <div><dt className="font-bold text-navy-800">Institution</dt><dd>{form.submitted.institution}</dd></div>
                  <div><dt className="font-bold text-navy-800">Session</dt><dd>{sessionTitle(form.submitted.session_id)}</dd></div>
                </dl>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-outline" onClick={form.reset}>Register again</button>
                <Link to="/" className="btn btn-navy">Back to home</Link>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={form.handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" autoComplete="name" {...field('full_name')} />
              <FormField label="Email address" type="email" autoComplete="email" {...field('email')} />
              <FormField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
              <FormField label="Institution name" autoComplete="organization" {...field('institution')} />
              <FormField label="Designation" autoComplete="organization-title" placeholder="For example, Lecturer" {...field('designation')} />
              <FormField label="Interested session" as="select" {...field('session_id')}>
                <option value="">Select a session</option>
                {SESSIONS.map((s) => <option key={s.id} value={s.id}>{s.title} (sample)</option>)}
              </FormField>
              <Honeypot value={form.trap} onChange={form.setTrap} />
              {form.status === 'error' && <div className="sm:col-span-2"><Alert type="error">{form.message}</Alert></div>}
              <p className="text-sm sm:col-span-2">Your details are used only to manage your registration and are visible to program administrators.</p>
              <button type="submit" className="btn btn-primary sm:col-span-2" disabled={form.status === 'loading'}>
                {form.status === 'loading' ? 'Submitting…' : 'Submit registration'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
