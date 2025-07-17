import { auth0 } from "@/app/lib/auth0";
import Search from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";

export default async function LoginPage() 
{
  
  const session = await auth0.getSession();

  // If user is logged in
  if(session)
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

  <a href="/auth/logout">
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
          Log out
        </button>
      </a>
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
