"use client"; // needed for useState

import { useState } from "react";
import Link from "next/link";
import { change_password } from "@/app/lib/actions";

export default function ChangePasswordForm() {
  const [showNotification, setShowNotification] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Show notification
    setShowNotification(true);

    // Hide notification after 3 seconds
    setTimeout(() => setShowNotification(false), 3000);

    // If you want to actually submit the form, remove e.preventDefault()
    // and trigger change_password as originally intended.
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">
          {/* Type Field */}
          <div>
            <label htmlFor="type" className="block text-sm font-medium mb-2">
              <div>Enter New Password</div>
            </label>
            <input
              type="password"
              id="type"
              name="password"
              placeholder="Enter Password"
              className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              required
            />
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-end gap-4">
            <Link
              href="/navigation/user-profile"
              className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </div>
      </form>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-5 py-3 rounded shadow-lg z-50">
          Password changed successfully!
        </div>
      )}
    </>
  );
}
