"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Image from "next/image";

const links = [
    {name: "add item", href:"/navigation/setup/add-item"}
    
]

export default function SetupNavLinks()
{
    return(
        //css overall nav bar
    <div className="flex item-center bg-red-50">
        <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-4">
            {links.map((link) =>{
                return(
                <Link
                    key = {link.name}
                    href = {link.href}

                    //css for individual tabs in the nav bar
                    className ="hover:bg-sky-100 hover:text-blue-600"
                    >
                    <p>{link.name}</p>
                    </Link>
                )
            }
        )}
        </div>
    </div>
    )
    
}