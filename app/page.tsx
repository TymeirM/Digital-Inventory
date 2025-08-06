'use client';

import Link from 'next/link';

export default function Page() {
  return (
    <main
      className="relative flex items-center justify-center h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('/logo-pha.png')`,
        backgroundSize: '800px 500px',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* Centered Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6 max-w-md px-6">
        <h1 className=" text-3xl font-bold text-white drop-shadow-md">
          Welcome to PHA Digital Inventory
        </h1>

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
        <p>
          The PHA Digital Inventory helps manage and track items efficiently. For more information, read our documentation:
          <Link
            href="https://1drv.ms/w/c/1d562f23afb936fd/Eblz_BRH_fhIkuPoeSHsnusBRdsz5kPsfwmHHMI1Nk2Stw?e=lYsbjM"
            className="text-blue-400 hover:underline ml-1"
          >
            Click Here
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-500 text-xs z-10">
        <p>© 2025 PHA Digital Inventory. All rights reserved.</p>
      </div>
    </main>
  );
}
