import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Spinner from './components/Spinner';
import PublicLayout from './layouts/PublicLayout';
import { NAV_LINKS, SITE } from './data/site';
import About from './pages/About';
import Benefits from './pages/Benefits';
import Contact from './pages/Contact';
import Faqs from './pages/Faqs';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProgramOverview from './pages/ProgramOverview';
import ProgramStructure from './pages/ProgramStructure';
import Register from './pages/Register';
import Trainers from './pages/Trainers';

// Admin code is downloaded only when someone visits /admin.
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));

function PageEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const label = [...NAV_LINKS, { to: '/register', label: 'Register' }].find((l) => l.to === pathname)?.label;
    document.title = label && pathname !== '/' ? `${label} | ${SITE.name}` : `${SITE.name} | Educator Development Initiative`;
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <PageEffects />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/program" element={<ProgramOverview />} />
          <Route path="/structure" element={<ProgramStructure />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="login" element={<AdminLogin />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
