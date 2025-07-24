'use client';

import { useState } from 'react';
import Link from 'next/link';
import {addLocation} from '@/app/lib/actions';
export default function AddLocationForm() {
  const [address, setAddress] = useState('');
  const [building, setBuilding] = useState('');
  const [department, setDepartment] = useState('');
  const [room, setRoom] = useState('');
  const [shelf, setShelf] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Address:', address);
    console.log('Building:', building);
    console.log('Department:', department);
    console.log('Room:', room);
    console.log('Shelf:', shelf);

    setAddress('');
    setBuilding('');
    setDepartment('');
    setRoom('');
    setShelf('');
  };

  return (
   <form action = {addLocation}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6 space-y-6">

        {/* Address Field */}
        <div>
          <label htmlFor="address" className="block text-sm font-medium mb-2">
            Address
          </label>
          <input
            type="text"
            id="addressID"
            name="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter Address"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm"
            required
          />
        </div>

        {/* Building Field */}
        <div>
          <label htmlFor="building" className="block text-sm font-medium mb-2">
            Building
          </label>
          <input
            type="text"
            id="building"
            name="building"
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
            placeholder="Enter Building"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm"
            required
          />
        </div>

        {/* Department Field */}
        <div>
          <label htmlFor="department" className="block text-sm font-medium mb-2">
            Department
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="Enter Department"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm"
            required
          />
        </div>

        {/* Room Field */}
        <div>
          <label htmlFor="room" className="block text-sm font-medium mb-2">
            Room
          </label>
          <input
            type="text"
            id="room"
            name="room"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            placeholder="Enter Room"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm"
            required
          />
        </div>

        {/* Shelf Field */}
        <div>
          <label htmlFor="shelf" className="block text-sm font-medium mb-2">
            Shelf
          </label>
          <input
            type="text"
            id="shelf"
            name="shelf"
            value={shelf}
            onChange={(e) => setShelf(e.target.value)}
            placeholder="Enter Shelf"
            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-sm shadow-sm"
            required
          />
        </div>
      </div>

      {/* Submit + Cancel Buttons */}
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/navigation/home"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="flex h-10 items-center rounded-lg bg-blue-600 px-6 text-sm font-medium text-white hover:bg-blue-700"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
