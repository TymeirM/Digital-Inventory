import { auth0 } from "@/app/lib/auth0";
import Search from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const session = await auth0.getSession();

  // If user is not logged in
  if (!session) {
    return (
      <main className="relative h-screen w-screen">
        <div className="absolute top-4 left-4">
          <h1 className="text-xl font-bold text-gray-800 mb-3">
            Welcome to PHA Digital Inventory!
          </h1>
          <div className="flex gap-4">
            <a href="/auth/login?screen_hint=signup">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
                Sign up
              </button>
            </a>
            <a href="/auth/login">
              <button className="bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 px-4 py-2 rounded-md">
                Log in
              </button>
            </a>
          </div>
        </div>
      </main>
    );
  }

  // If user is logged in
  return (
    <div className="flex flex-col items-center mt-4 md:mt-8">
  <Link href="/navigation/home" className="mb-2">
    <Image
      src="/pha-home-icon.png"
      width={200}
      height={200}
      alt="icon"
      className="mx-auto"
    />
  </Link>

  <div className="w-full max-w-md">
    <Search placeholder="Search items..." />
  </div>
</div>

  );
}


/*
<h1 className="text-2xl font-bold mb-4">
        Welcome, {session.user.name}!
      </h1>
      <a href="/auth/logout">
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
          Log out
        </button>
*/
