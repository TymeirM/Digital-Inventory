"use client"

import { useSearchParams, usePathname, useRouter } from "next/navigation"

export default function Search({placeholder}: {placeholder: string })
{
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const {replace} = useRouter();
  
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
      replace(`${pathname}?${params.toString()}`);
    }

    return(
        <div className="flex justify-center w-full mt-8">
  <div className="w-full max-w-md">
    
    <input
      className="block w-full rounded-md border border-gray-300 py-3 px-4 text-base shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
      placeholder={placeholder}
      onChange={(e) => {
        handleSearch(e.target.value);
      }}
      defaultValue={searchParams.get('query')?.toString()}
    />
    </div>
    </div>
    )
}