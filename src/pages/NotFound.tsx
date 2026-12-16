import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[80svh] place-content-center justify-items-start pt-24">
      <h1 className="text-5xl font-medium">Page not found</h1>
      <p className="mt-4 text-mist">The address may be mistyped, or the project has moved.</p>
      <Link to="/" className="btn btn-solid mt-8">Go to the home page</Link>
    </div>
  );
}
