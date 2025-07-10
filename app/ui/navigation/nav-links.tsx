"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";


//map of links to display in the top navigation

const links = [
    {name: "Home", href:"/navigation/home"},
    {name: "Setup", href:"/navigation/setup"},
    {name: "Report", href:"/navigation/report"},
    {name: "User Profile", href:"/navigation/user-profile"},
    {name: "Log", href:"/navigation/log"},
];

export default function NavLinks()
{
    const pathname = usePathname();
    return(
        //css for overall nav bar 
        <div className="flex justify-center bg-gray-50">
        {links.map((link) =>{
            return(
                <Link
                    key = {link.name}
                    href = {link.href}
                    //css for individual tabs in the nav bar
                    className={clsx("flex h-[48px] grow items-center justify-center  bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3",
                        {
                            //conditional css, highlights active page in nav bar
                            "bg-sky-100 text-blue-600": pathname === link.href,
                            //"bg-red-600 text-black": pathname === link.href,
                        },
                    )}
                >
                <p>{link.name}</p>
                </Link>
            )
        })}
        </div>
    )
}
