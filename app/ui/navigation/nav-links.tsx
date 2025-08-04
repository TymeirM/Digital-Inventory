'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import {auth} from "@/auth"
import { fetchUsersbyEmail } from '@/app/lib/data';


export default function NavLinks({userpermission}:{userpermission:any}) {

  const links =
  userpermission === "Admin"
    ? [
        { name: 'Home', href: '/navigation/home' },
        { name: 'Setup', href: '/navigation/setup' },
        { name: 'Report', href: '/navigation/report' },
        { name: 'User Profile', href: '/navigation/user-profile' },
        { name: 'Log', href: '/navigation/log' },
      ]
    : userpermission === "Read" || userpermission === "Read-Upload" || userpermission === "Read-Write"
    ? [
        { name: 'Home', href: '/navigation/home' },
        { name: 'Setup', href: '/navigation/setup' },
        { name: 'Report', href: '/navigation/report' },
        { name: 'User Profile', href: '/navigation/user-profile' },
      ]
    : [];  // No links if userpermission is null or unrecognized


  
const setupLinks =
  userpermission === "Admin" || userpermission === "Read-Write"
    ? [
        { name: 'add item', href: '/navigation/setup/add-item' },
        { name: 'add brand/type', href: '/navigation/setup/add-brand-type' },
        { name: 'add type', href: '/navigation/setup/add-type' },
        { name: 'add bulk', href: '/navigation/setup/add-bulk' },
        { name: 'add location', href: '/navigation/setup/add-location' },
        { name: 'edit and delete brand', href: '/navigation/setup/edit-delete-brand' },
      ]
    : userpermission === "Read-Upload"
    ? [
        { name: 'add item', href: '/navigation/setup/add-item' },
        { name: 'add bulk', href: '/navigation/setup/add-bulk' },
        
      ]
    : userpermission === "Read"
    ? []
    : [
        
      ];


  const pathname = usePathname();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    setShowDropdown((prev) => {
      console.log('Dropdown toggled:', !prev);
      return !prev;
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="print-hidden flex items-center bg-gray-50 p-2 relative z-10">
      {/* Logo */}
      <Link href="/navigation/home" className="mr-4">
        <Image src="/pha-icon.png" width={50} height={50} alt="icon" />
      </Link>

      {/* Nav Links */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-4 z-20">
        {links.map((link) =>
          link.name === 'Setup' ? (
            <div key="Setup" className="relative" ref={dropdownRef}>
              <button
                onClick={handleToggle}
                className={clsx(
                  'flex h-[48px] grow items-center justify-center bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
                  {
                    'bg-sky-100 text-blue-600':
                      pathname?.startsWith('/navigation/setup') || showDropdown,
                  }
                )}
              >
                {link.name}
              </button>

              {showDropdown && (
                <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-gray-200 rounded shadow z-[999]">
                  {setupLinks.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={clsx(
                        'block px-4 py-2 text-sm text-gray-800 hover:bg-sky-100',
                        {
                          'bg-sky-100 text-blue-600':
                            pathname === item.href,
                        }
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                'flex h-[48px] grow items-center justify-center bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
                {
                  'bg-sky-100 text-blue-600': pathname === link.href,
                }
              )}
            >
              <p>{link.name}</p>
            </Link>
          )
        )}
      </div>
    </div>
  );
}


