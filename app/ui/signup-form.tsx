'use client';


import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addUser } from '@/app/lib/actions';
import { signIn } from 'next-auth/react';
import { AtSymbolIcon, KeyIcon, UserIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';


export default function SignupForm() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    const result = await addUser(formData);

    if (typeof result === 'string') {
        setErrorMessage(result);
        setIsPending(false);
      } else {
        router.push('/login'); // No auto-login — just send them to login page
      }
  };

  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            <h1 className="text-xl font-bold">Sign Up</h1>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
          <h2 className={` mb-3 text-2xl`}>Create an account</h2>

          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-medium text-gray-900">
              First Name
            </label>
            <div className="relative">
              <input
                id="name"
                name="firstName"
                type="text"
                placeholder="Your First name"
                required
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>

          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-medium text-gray-900">
              Last Name
            </label>
            <div className="relative">
              <input
                id="name"
                name="lastName" 
                type="text"
                placeholder="Your Last name"
                required
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-medium text-gray-900">
              Email
            </label>
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your email address"
                required
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-xs font-medium text-gray-900">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type="password"
                minLength={6}
                placeholder="Create a password"
                required
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>

          <Button type="submit" className="mt-4 w-full" aria-disabled={isPending}>
            Sign up <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
          </Button>

          <div className="flex h-8 items-end space-x-1" aria-live="polite" aria-atomic="true">
            {errorMessage && (
              <>
                <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
                <p className="text-sm text-red-500">{errorMessage}</p>
              </>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}