import { Link, Outlet } from 'react-router-dom';
import Logo from '../components/Logo';
import { AuthProvider } from '../hooks/useAuth';

export default function AdminLayout() {
  return (
    <AuthProvider>
      <div className="min-h-dvh bg-navy-50">
        <header className="border-b border-navy-100 bg-white">
          <div className="container-page flex h-20 items-center justify-between">
            <Link to="/"><Logo className="h-16" /></Link>
            <Link to="/" className="font-semibold text-navy-800 underline">Back to website</Link>
          </div>
        </header>
        <main className="container-page py-8"><Outlet /></main>
      </div>
    </AuthProvider>
  );
}
