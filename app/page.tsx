import { auth0 } from "@/app/lib/auth0";
import Search from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";


import { redirect } from "next/navigation";


export default async function Home()
{
  const session = await auth0.getSession();
  if(!session)
  { 
  return (
<main
  className="relative h-screen w-screen bg-center bg-no-repeat"
  style={{
    backgroundImage: `url('/logo-pha.png')`,
    backgroundSize: `400px`
  }}
>
  <div className="flex flex-col items-center justify-center h-full bg-black/50">
    <h1 className="text-3xl font-bold text-white mb-6 text-center">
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
  if(session)
  {
    return(
        redirect("/navigation/home")
    )
  }


  
}
