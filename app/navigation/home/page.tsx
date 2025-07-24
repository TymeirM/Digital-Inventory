import { auth0 } from "@/app/lib/auth0";
import SearchWithFilter from "@/app/ui/search";
import Link from "next/link";
import Image from "next/image";
import { fetchItems, fetchFilters } from "@/app/lib/data";

export default async function LoginPage({searchParams,}: {searchParams?: { [key: string]: string };}) {
  const query = searchParams?.query || "";

  const brands = searchParams?.brand?.split(",") ?? [];
  const types = searchParams?.type?.split(",") ?? [];
  const locations = searchParams?.location?.split(",") ?? [];

  const items = await fetchItems({
    query,
    filters: {
      brand: brands,
      type: types,
      location: locations,
    },
  });
  const filters = await fetchFilters();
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
