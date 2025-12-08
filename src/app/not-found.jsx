import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-16 space-y-4">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p className="text-lg text-base-content/75">The page you requested could not be found.</p>
      <Link href="/" className="btn btn-primary btn-sm">Return Home</Link>
    </div>
  );
}
