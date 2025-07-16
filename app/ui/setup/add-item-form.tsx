import { TypeField, BrandField, UserField, LocationField } from '@/app/lib/definitions'; 

import Link from "next/link";
///import {Button} from "@/app/ui/button";
import { addItem } from "@/app/lib/actions";


interface FormProps{
    types: TypeField[];
    brands: BrandField[];
    users: UserField[];
    locations: LocationField[];
}
//export default function Form({ types, brands, locations}: FormProps ) {} USE ONCE DEFINITIONS is created

export default function Form({types, brands, users, locations}: FormProps)
{
    return (
        
        
        //<form action = {addItem}>
        <form action = {addItem}>
            <div className="rounded-md bg-gray-50 p-4 md:p-6">
                {/*Drop-down for types */}
                <div className="mb-4">
                    <label htmlFor="type" className="mb-2 block text-sm font-medium">
                        Select a Type
                    </label>
                    <div className='relative'>
                        <select
                            id="type"
                            name="typeId"
                            className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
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

                {/*Drop-down for brands */}
                <div className='mb-4'>
                    <label htmlFor="brand" className="mb-2 block text-sm font-medium">
                        Select a Brand
                    </label>
                    <div>
                        <select
                            id="brand"
                            name="brandId"
                            className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                            defaultValue=""   
                            >
                        <option value="" disabled>
                            Select a brand
                        </option>
                        {brands.map((brand)=>(
                            <option key={brand.id} value={brand.id}>
                                {brand.name}
                            </option>
                        )
                    )}
                        </select>                
                    </div>
                </div>
                    
                {/*Text Field for Serial Number */}
                <div className='mb-4'>
                    <label htmlFor="S/N" className="mb-2 block text-sm font-medium">
                        Enter Serial Number
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                        <input
                            id="s/n"
                            name="s/n"
                            type="text"
                            placeholder="Enter Serial Number"
                            className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                        />
        
                        </div>
                    </div>
                </div>

                    {/*drop-down for Asset Tag */}
                <div className='mb-4'>
                    <label htmlFor="AssetTag" className="mb-2 block text-sm font-medium">
                        Enter Asset Tag
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                        <input
                            id="AssetTag"
                            name="AssetTag"
                            type="text"
                            placeholder="Enter Asset Tag"
                            className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                        />
                        </div>
                    </div>
                </div>

                 {/*Drop-down for User */}
                <div className='mb-4'>
                    <label htmlFor="user" className="mb-2 block text-sm font-medium">
                        Select a User
                    </label>
                    <div>
                        <select
                            id="user"
                            name="userId"
                            className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                            defaultValue=""   
                            >
                        <option value="" disabled>
                            Select a User
                        </option>
                        {users.map((user)=>(
                            <option key={user.id} value={user.id}>
                                {user.name}
                            </option>
                        )
                    )}
                        </select>                
                    </div>
                </div>

                {/*Drop-down for Locations */}
                <div className='mb-4'>
                    <label htmlFor="location" className="mb-2 block text-sm font-medium">
                        Select a Location
                    </label>
                    <div>
                        <select
                            id="location"
                            name="locationId"
                            className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
                            defaultValue=""   
                            >
                        <option value="" disabled>
                            Select a Location
                        </option>
                        {locations.map((location)=>(
                            <option key={location.id} value={location.id}>
                                {location.name}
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
        <button 
        type="submit"
        className="flex h-10 items-center rounded-lg bg-blue-500 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 active:bg-blue-600 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
            >Add Item
        </button>
      </div>

        </form>

    )
}
