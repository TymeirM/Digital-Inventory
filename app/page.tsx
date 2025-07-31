'use client';

import Link from 'next/link';
// Main launch page component 
//Flex flex-col items-center justify-center absolute inset-0 bg-gradient-to-b from-black/80 to-transparent">
export default function Page() {
  return (
   <main
  className=" flex items-center justify-center h-screen w-screen bg-no-repeat bg-center "
  style={{
    className: "bg-black bg-opacity-50",
    backgroundImage: `url('/logo-pha.png')`,
    backgroundSize: '800px 500px'
    
  }}
>

  <div className="w-full max-w-[400px] flex flex-col space-y-2.5 p-4n">
    <div className="">
      <div className="w-32 text-white md:w-36">
        <h1 className={`text-2xl font-bold `}></h1>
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

 <div className="absolute bottom-5 left-0 right-0 h-16  from-gray-800 to-transparent flex items-center justify-center">
   <p>The PHA Digital Inventory is a web application designed to help manage and track items efficiently.
    for more information please read our provided documentation => 
    <Link href="/documentation" className="text-blue-500 hover:underline ml-2">
  Click Here 
</Link>
</p>

  </div>
  <div className="absolute bottom-4 left-1/2 transform  -translate-x-1/2 text-gray-500 text-sm">
    <p>© 2025 PHA Digital Inventory. All rights reserved.</p>
    </div>
</main>

  );
}