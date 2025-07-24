"use client"

import { useSearchParams, usePathname, useRouter } from "next/navigation"
import {useState} from "react";
import { Funnel} from "lucide-react";

export default function SearchWithFilter({filters }: {filters : any })
{
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const {replace} = useRouter();


  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState <{ [key: string]: Set<string>}>({
    brand: new Set(),
    type: new Set(),
    location: new Set(),
  });

  function toggleFilter(group: string, value:string)
  {
    setSelected((prev) => {
      const newGroup = new Set(prev[group])
        newGroup.has(value) ? newGroup.delete(value) : newGroup.add(value);
        console.log({...prev,[group]: newGroup})
      return {...prev,[group]: newGroup};
    });
  }
  
    function handleSearch(term: string)
    {
      const params = new URLSearchParams(searchParams)
      if (term)
      {
        params.set('query', term)
      }
      else{
        params.delete('query')
      }

      //append filter selections
      for (const key in selected)
      {
        if(selected[key].size > 0)
        {
          params.set(key,Array.from(selected[key]).join(","))
        }
        else{
          params.delete(key);
        }
      }
      replace(`${pathname}?${params.toString()}`);
    }


     return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="flex items-center gap-2">
        <input
          className="block w-full rounded-md border border-gray-300 py-3 px-4 text-base shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          placeholder="Search items..."
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get("query") || ""}
        />
        <button
          className="p-2"
          onClick={() => setShowFilters((prev) => !prev)}
        >
          <Funnel className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {showFilters && (
        <div className="absolute z-10 mt-2 bg-white border rounded-md shadow-md p-4 w-full">
          {/* Brands */}
          <div>
            <h3 className="font-semibold text-sm mb-1">Brands</h3>
            {filters.brands.map((b: any) => (
              <label key={b.brand_id} className="block text-sm">
                <input
                  type="checkbox"
                  checked={selected.brand.has(b.brand_id.toString())}
                  onChange={() => toggleFilter("brand", b.brand_id.toString())}
                />{" "}
                {b.name}
              </label>
            ))}
          </div>

          {/* Types */}
          <div className="mt-4">
            <h3 className="font-semibold text-sm mb-1">Types</h3>
            {filters.types.map((t: any) => (
              <label key={t.type_id} className="block text-sm">
                <input
                  type="checkbox"
                  checked={selected.type.has(t.type_id.toString())}
                  onChange={() => toggleFilter("type", t.type_id.toString())}
                />{" "}
                {t.name}
              </label>
            ))}
          </div>

          {/* Locations */}
          <div className="mt-4">
            <h3 className="font-semibold text-sm mb-1">Locations</h3>
            {filters.locations.map((l: any) => (
              <label key={l.location_id} className="block text-sm">
                <input
                  type="checkbox"
                  checked={selected.location.has(l.location_id.toString())}
                  onChange={() => toggleFilter("location", l.location_id.toString())}
                />{" "}
                {l.address} {l.building}
              </label>
            ))}
          </div>
           <button
         className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
          onClick={() => {handleSearch(searchParams.get("query") || "");
            setShowFilters(false);
          }} // Pass the current search string
          >
            Apply Filters
          </button>
        </div>
      )}
     
    </div>
  );
}