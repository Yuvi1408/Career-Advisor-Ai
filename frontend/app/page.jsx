'use client';

import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen text-white">
      <div className="text-center p-8 bg-neutral-900 border border-neutral-800 shadow-2xl shadow-blue-500/10 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to the AI Career Strategist
        </h1>
        <p className="text-lg text-neutral-400 mb-8">
          Your personalized guide to the modern job market.
        </p>
        <button
          onClick={() => router.push('/dashboard')}
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-transform hover:scale-105 duration-300"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}