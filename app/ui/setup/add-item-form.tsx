import { TypeField } from '@/app/lib/definitions'; 

import Link from "next/link";
//import {Button} from "@/app/ui/button" NEED TO CREATE button FILE
//import { addItem } from "@/app/lib/actions";


interface FormProps{
    types: TypeField[];
    //brands: brandField[];
    //locations: locationField[];
}
//export default function Form({ types, brands, locations}: FormProps ) {} USE ONCE DEFINITIONS is created

export default function Form({types}: {types: TypeField[]})
{
    return (
        
        
        //<form action = {addItem}>
        <form>
            <div className="rounded-md bg-gray-50 p-4 md:p-6">
                {/* Type Name */}
                <div className="mb-4">
                    <label htmlFor="type" className="mb-2 block text-sm font-medium">
                        Choose type
                    </label>
                    <div>
                        <select
                            id="type"
                            name="typeId"
                            className=""
                            defaultValue=""   
                            >
                        <option value="" disabled>
                            Select a type
                        </option>
                        {types.map((type)=>(
                            <option key={type.id} value={type.id}>
                                {type.name}
                            </option>
                        )
                    )}
                        </select>                
                    </div>
                </div>
            </div>

        <div className="mt-6 flex justify-end gap-4">
            <Link
          href="/navigation/home"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
    
      </div>

        </form>

    )
}
