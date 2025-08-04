'use client';
import React, { useState } from 'react';


// Item Preview Component
interface PreviewFormProps {
  formData: {
    brandName: string;
    typeName: string;
    serialNumber: string;
    assetTag: string;
    description: string;
    userName: string;
    locationName: string;
  };
  onCancel: () => void;
  onConfirm: () => void;
}

export function ItemPreviewForm({ formData, onCancel, onConfirm }: PreviewFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onCancel();
      }, 5500);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded shadow-md space-y-4">
        <h2 className="text-xl font-bold">Preview Item Details</h2>
        <ul className="space-y-2 text-gray-800">
          <li><strong>Brand:</strong> {formData.brandName}</li>
          <li><strong>Type:</strong> {formData.typeName}</li>
          <li><strong>Serial Number:</strong> {formData.serialNumber}</li>
          <li><strong>Asset Tag:</strong> {formData.assetTag}</li>
          <li><strong>Description:</strong> {formData.description}</li>
          <li><strong>User:</strong> {formData.userName}</li>
          <li><strong>Location:</strong> {formData.locationName}</li>
        </ul>
        <div className="flex justify-end space-x-4">
          <button onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
          <button onClick={handleConfirm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
          Submission has been entered!
        </div>
      )}
    </>
  );
}



// Location Preview Component
interface PreviewLocationFormProps {
  formData: {
    address: string;
    building: string;
    department: string;
    room: string;
    shelf: string;
  };
  onCancel: () => void;
  onConfirm: () => void;
}

export function PreviewLocationForm({ formData, onCancel, onConfirm }: PreviewLocationFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onCancel();
      }, 5500);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-bold">Preview Location</h2>
        <ul className="space-y-2 text-gray-700">
          <li><strong>Address:</strong> {formData.address}</li>
          <li><strong>Building:</strong> {formData.building}</li>
          <li><strong>Department:</strong> {formData.department}</li>
          <li><strong>Room:</strong> {formData.room}</li>
          <li><strong>Shelf:</strong> {formData.shelf}</li>
        </ul>
        <div className="flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
          <button onClick={handleConfirm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
           Submission has been entered!
        </div>
      )}
    </>
  );
}



// Brand/Type Preview Component
interface PreviewBrandFormProps {
  formData: {
    brandName: string;
    typeNames: string[];
  };
  onCancel: () => void;
  onConfirm: () => void;
}

export function PreviewBrandForm({ formData, onCancel, onConfirm }: PreviewBrandFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onCancel();
      }, 5500);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-bold">Preview Brand & Types</h2>
        <ul className="space-y-2 text-gray-700">
          <li><strong>Brand:</strong> {formData.brandName}</li>
          <li>
            <strong>Selected Types:</strong>
            <ul className="list-disc list-inside mt-1 ml-2 space-y-1">
              {formData.typeNames.length > 0 ? (
                formData.typeNames.map((type, index) => <li key={index}>{type}</li>)
              ) : (
                <li>None selected</li>
              )}
            </ul>
          </li>
        </ul>
        <div className="flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
          <button onClick={handleConfirm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
          Submission has been entered!
        </div>
      )}
    </>
  );
}



// Type Preview Component
interface PreviewTypeFormProps {
  formData: {
    typeName: string;
  };
  onCancel: () => void;
  onConfirm: () => void;
}

export function PreviewTypeForm({ formData, onCancel, onConfirm }: PreviewTypeFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onCancel();
      }, 5500);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-bold">Preview Type</h2>
        <ul className="space-y-2 text-gray-700">
          <li><strong>Type Name:</strong> {formData.typeName}</li>
        </ul>
        <div className="flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
          <button onClick={handleConfirm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
          Submission has been entered!
        </div>
      )}
    </>
  );
}



// Bulk Upload Preview Component
interface BulkPreviewFormProps {
  rows: any[];
  onCancel: () => void;
  onConfirm: () => void;
}

export function BulkPreviewForm({ rows, onCancel, onConfirm }: BulkPreviewFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConfirm = async () => {
    try {
      await onConfirm();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onCancel();
      }, 5500);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <>
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-bold">Preview Bulk Import</h2>
        <div className="overflow-x-auto max-h-[400px] border rounded">
          <table className="min-w-full text-sm text-left border">
            <thead className="bg-gray-100">
              <tr>
                {Object.keys(rows[0] || {}).map((key) => (
                  <th key={key} className="px-4 py-2 border">{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((val, j) => (
                    <td key={j} className="px-4 py-2 border">
                      {typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
          <button onClick={handleConfirm} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </div>
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
           Submission has been entered!
        </div>
      )}
    </>
  );
}


