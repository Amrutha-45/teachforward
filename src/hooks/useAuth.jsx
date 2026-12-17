import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = still loading
  const [check, setCheck] = useState({ userId: null, isAdmin: false, error: '' });
  const userId = session?.user?.id ?? null;

  useEffect(() => {
    if (!supabase) return setSession(null);
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    supabase.rpc('is_admin').then(
      ({ data, error }) => {
        if (active) setCheck({ userId, isAdmin: data === true, error: error ? 'Could not verify admin access.' : '' });
      },
      () => {
        if (active) setCheck({ userId, isAdmin: false, error: 'Could not verify admin access.' });
      },
    );
    return () => { active = false; };
  }, [userId]);

  const checked = check.userId === userId;
  const value = {
    session,
    isAdmin: Boolean(userId) && checked && check.isAdmin,
    authError: checked ? check.error : '',
    loading: session === undefined || (Boolean(userId) && !checked),
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signOut: () => supabase.auth.signOut(),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
