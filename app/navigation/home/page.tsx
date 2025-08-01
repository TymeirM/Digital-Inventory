
import SearchWithFilter from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";
import { fetchItems, fetchFilters } from "@/app/lib/data";
import { signOut } from '@/auth';

interface HomePageProps {
  searchParams?: { query?: string }
}


export default async function HomePage({ searchParams }: HomePageProps)
{
    
  const query = searchParams?.query || "";
  const items = await fetchItems({query})
  const filters = await fetchFilters();
 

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
    <SearchWithFilter filters={filters}/>
    {query === "" ? (
        <p className="mt-6 text-center text-gray-500"></p>
      ) : items.length === 0 ? (
        <p className="mt-6 text-center text-gray-500">No items found for "{query}".</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {items.map((item) => (
            <li key={item.item_id} className="border p-4 rounded-md shadow">
              <Link href = {`/navigation/item-details/${item.item_id}`}>
                <p><strong>{item.name[0]} {item.name[1]}</strong></p>
                <p><strong>SN: </strong>{item.serial_number}</p>
                <p className="text-gray-500">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
  </div>

  <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        >
          <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-red-500 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <div className="hidden md:block">Sign Out</div>
          </button>
        </form>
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
