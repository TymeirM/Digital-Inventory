"use client";
import { useState } from "react";
import { EditItemById } from "@/app/lib/actions";

interface Props {
   itemId: any;
   item: any;
}

export default function EditFormToggle({ itemId, item }: Props) {
  const [showForm, setShowForm] = useState(false);
const [formdata, setformdata] = useState<any>(null);

 const handleConfirm = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const form = Object.fromEntries(data.entries());

  setShowForm(true);
  setformdata(form); // this is fine for UI

  console.log("Form Data:", form, "Item ID:", itemId);
  await EditItemById(form, itemId); // use `form` directly here 
};
  if (showForm && formdata) { console.log("FormData is available,", formdata);
  } 
  const handleCancel = () => {
    setShowForm(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = () => {
    console.log("Item Deleted");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
        >
          Edit
        </button>
        <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm">
          Delete
        </button>
        <button
          onClick={handlePrint}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
        >
          Print
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleConfirm}
          className="bg-gray-100 p-4 rounded-md shadow space-y-4"
        >
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Type</label>
            <input
              type="text"
              name="type"
              defaultValue={item.name[1]}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <input
              type="text"
              name="brand"
              defaultValue={item.name[0]}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Assigned To */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Assigned To</label>
            <input
              type="text"
              name="assignedTo"
              defaultValue={`${item.first_name} ${item.last_name}`}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Serial Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Serial Number</label>
            <input
              type="text"
              name="serialNumber"
              defaultValue={item.serial_number}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Asset Tag */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Asset Tag</label>
            <input
              type="text"
              name="assetTag"
              defaultValue={item.asset_tag}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              type="text"
              name="description"
              defaultValue={item.description}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Confirm/Cancel Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

