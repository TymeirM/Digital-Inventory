import SearchWithFilter from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";
import { fetchItems, fetchFilters, fetchUsersbyEmail } from "@/app/lib/data";
import { signOut } from '@/auth';
import { auth } from '@/auth';

interface HomePageProps {
  searchParams?: Promise<{ query?: string }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = searchParams ? await searchParams : {};
  const query = params.query || "";
  const items = await fetchItems({ query });

  const session = await auth();

  const filters = await fetchFilters();

  const userArray = await fetchUsersbyEmail(session?.user?.email);
  const userpermission = userArray[0]?.permissions;

  if(!userpermission || userpermission === "NULL")
  {
    return(
    <div className="flex items-center justify-center min-h-screen px-4 text-center">
        <div className="text-lg text-gray-700 font-medium">
          Please wait to be approved by an admin.
        </div>
        {/* Sign Out */}
              <form
                action={async () => {
                  'use server';
                  await signOut({ redirectTo: '/' });
                }}
               
              >
                <button className="text-sm font-semibold px-3 py-1 rounded-md bg-white border border-gray-300 text-red-600 hover:bg-red-600 hover:text-white transition-all">
                  Sign Out
                </button>
              </form>
      </div>
      )
  }

  return (
    <div className="relative flex flex-col items-center min-h-screen px-4 pt-6 md:pt-10">
      {/* Sign Out */}
      <form
        action={async () => {
          'use server';
          await signOut({ redirectTo: '/' });
        }}
        className="absolute top-4 right-4"
      >
        <button className="text-sm font-semibold px-3 py-1 rounded-md bg-white border border-gray-300 text-red-600 hover:bg-red-600 hover:text-white transition-all">
          Sign Out
        </button>
      </form>

      {/* Logo / Home link */}
      <Link href="/navigation/home" className="mb-4">
        <Image
          src="/pha-home-icon.png"
          width={180}
          height={180}
          alt="PHA Home Icon"
          className="mx-auto"
        />
      </Link>

      {/* Search Bar */}
      <div className="w-full max-w-md">
        <SearchWithFilter filters={filters} />

        {/* Results section */}
        {query === "" ? (
          <p className="mt-6 text-center text-gray-500"></p>
        ) : items.length === 0 ? (
          <p className="mt-6 text-center text-gray-500">
            No items found for "<span className="font-medium">{query}</span>".
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {items.map((item) => (
              <li
                key={item.item_id}
                className="border border-gray-200 p-4 rounded-md shadow hover:shadow-md transition"
              >
                <Link href={`/navigation/item-details/${item.item_id}`}>
                  <p className="text-lg font-semibold text-blue-700">
                    {item.name[0]} {item.name[1]}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>SN:</strong> {item.serial_number}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {item.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
