import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Spinner from './Spinner';

// This only controls what is shown. The real protection is Row Level Security in the database.
export default function ProtectedRoute({ children }) {
  const { loading, isAdmin } = useAuth();
  if (loading) return <Spinner label="Checking access" />;
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
}
