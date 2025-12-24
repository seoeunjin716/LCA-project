'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome</h1>
      <div className="space-y-4">
        <Link href="/chat" className="block text-blue-600 hover:underline">
          Go to Chat
        </Link>
        <Link href="/lca" className="block text-blue-600 hover:underline">
          Go to LCA
        </Link>
        <Link href="/esgseed" className="block text-blue-600 hover:underline">
          Go to ESG Seed
        </Link>
      </div>
    </div>
  );
}
