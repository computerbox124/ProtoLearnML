import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-slate-400 mb-8">Lesson not found</p>
      <Link
        href="/linear-algebra/vectors"
        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg"
      >
        Go to First Lesson
      </Link>
    </div>
  );
}
