import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3">The page you were looking for does not exist.</p>
      <Link to="/" className="btn btn-navy mt-8">Back to home</Link>
    </div>
  );
}
