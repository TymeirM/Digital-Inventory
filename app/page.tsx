'use client';

import Link from 'next/link';

export default function Page() {
  return (
    <main
      className="relative flex items-center justify-center h-screen w-screen bg-cover bg-center bg-no-repeat"
      
      
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* Centered Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6 max-w-md px-6">
      

        <p className="text-gray-200 text-sm">
          Manage and track your assets with ease and transparency.
        </p>

        <div className="w-full space-y-3">
          <Link
            href="/signup"
            className=" block w-full text-center rounded-md bg-green-500 py-2 text-white font-semibold hover:bg-green-600 transition"
          >
            Sign Up
          </Link>

          <Link
            href="/login"
            className="block w-full text-center rounded-md bg-blue-500 py-2 text-white font-semibold hover:bg-blue-600 transition"
          >
            Log In
          </Link>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-16 w-full px-4 text-center text-sm text-gray-300 z-10">
       
      </div>

      
    </main>
  );
}
