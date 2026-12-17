import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import Spinner from '../../components/Spinner';
import { useAuth } from '../../hooks/useAuth';
import { isSupabaseConfigured } from '../../lib/supabase';

export default function AdminLogin() {
  const { session, isAdmin, loading, authError, signIn, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <Spinner label="Checking access" />;
  if (isAdmin) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    try {
      const { error: authFailure } = await signIn(email.trim(), password);
      if (authFailure) setError(authFailure.status === 400 ? 'Incorrect email or password.' : 'Sign in failed. Please try again.');
    } catch {
      setError('Could not reach the server. Check your connection.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card mx-auto max-w-md">
      <h1 className="text-3xl font-bold">Admin sign in</h1>
      {!isSupabaseConfigured ? (
        <div className="mt-5"><Alert>Supabase is not connected. Add your keys to <code>.env</code> (see README) to enable admin sign in.</Alert></div>
      ) : session ? (
        <div className="mt-5 space-y-4">
          <Alert type="error">{authError || 'This account does not have admin access.'}</Alert>
          <button type="button" className="btn btn-navy w-full" onClick={signOut}>Sign out</button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
          <FormField label="Email address" name="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          <FormField label="Password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <Alert type="error">{error}</Alert>}
          <button type="submit" className="btn btn-navy w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
      )}
    </div>
  );
}
