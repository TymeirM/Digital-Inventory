'use client';

import Link from 'next/link';
// Main launch page component
export default function Page() {
  return (
   <main
  className="main-with-overlay flex items-center justify-center h-screen w-screen bg-no-repeat bg-center"
  style={{
    backgroundImage: `url('/logo-pha.png')`,
    backgroundSize: '1000px',
  }}
>
  <div className="w-full max-w-[400px] flex flex-col space-y-2.5 p-4">
    <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
      <div className="w-32 text-white md:w-36">
        <h1 className={`text-2xl font-bold `}>Launch Page</h1>
      </div>
    </div>

    <Link
          href="/signup"
          className="text-center rounded-md bg-green-500 py-2 text-white font-medium hover:bg-green-600"
        >
          Sign Up
        </Link>

        <Link
          href="/login"
          className="text-center rounded-md bg-blue-500 py-2 text-white font-medium hover:bg-blue-600"
        >
          Log In
        </Link>
  </div>
</main>

  );
}