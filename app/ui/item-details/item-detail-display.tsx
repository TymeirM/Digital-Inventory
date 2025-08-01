"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SelectBrandItemDetails from "@/app/ui/item-details/select-brand-item-details";
import {addItemImage, deleteItemById} from "@/app/lib/actions"; 



export default function ItemDetailDisplay({ item, brands, userpermission, userId }: { item: any, brands:{ brand_id: string; name: string }[], userpermission: any, userId: any }) {


    const [showBrandForm, setshowBrandForm] = useState(false);
    const [showDeletePrint, setshowDeletePrint] = useState(true);
    const [PreviewURL, setPreviewURL] = useState<string | null>(null);
    const router = useRouter();
    const showButton = userpermission === "Admin" || userpermission === "Read-Write";
   const handleSelectBrand = (brandName: string) => {
    router.push(`/navigation/item-details/${item.item_id}/${brandName}`);
  };
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
      if (file) {
    const reader = new FileReader();
    reader.onloadend = () => setPreviewURL(reader.result as string);
    reader.readAsDataURL(file);
  
    await addItemImage(item.item_id,userId,file.name)
  }
};
    return (
        <div key={item.item_id} className="max-w-5xl mx-auto p-6 bg-white rounded-md shadow space-y-6">
        {/*Image + Title/Location/Description */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image Placeholder */}
          <div className="w-60 h-44 border border-gray-300 rounded-md flex items-center justify-center text-gray-400 text-sm relative overflow-hidden">
  {PreviewURL || item.Image ? (
  <img
  src={item.Image ? `/uploads/${item.Image}` : PreviewURL || undefined}
  alt={item.Image || "Item Image"}
  className="w-32 h-32 object-cover"
/>
) : (
  "Click here to upload an image"
)}
  <input
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    className="absolute inset-0 opacity-0 cursor-pointer"
  />
</div>

  
          {/* Info */}
          <div className="flex flex-col justify-center text-gray-800 md:ml-6 space-y-2">
            <h2 className="text-2xl font-semibold">
              {item.name[0]}: {item.name[1]}
            </h2>
            <p><strong>Location:</strong> {item.address}, {item.building}, Room: {item.room}</p>
            <p className="text-sm text-gray-600 italic">
              Description: {item.description || "No description provided."}
            </p>
          </div>
        </div>
  
        {/* Item Box */}
        <div className="bg-gray-50 p-4 rounded-md border text-gray-800 space-y-2">
          <h3 className="text-lg font-semibold mb-2">About this Item</h3>
          <p><strong>Type:</strong> {item.name[1]}</p>
          <p><strong>Brand:</strong> {item.name[0]}</p>
          <p><strong>Assigned To:</strong> {item.first_name} {item.last_name}</p>
          <p><strong>Serial Number:</strong> {item.serial_number}</p>
          <p><strong>Asset Tag:</strong> {item.asset_tag}</p>
        </div>
  
       {/* Button Row */}
       {showButton && 
      <div className="flex gap-3 print-hidden">
        <button
          onClick={() =>{ setshowBrandForm(!showBrandForm)
            setshowDeletePrint(!showDeletePrint)
          }}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
        >
          Edit
        </button>
        {showDeletePrint && 
        <div className="flex gap-3 print-hidden">
            <button
              className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
              onClick={() => deleteItemById(item.item_id,userId)}
            >
              Delete
            </button>
            <button
              onClick={() => window.print()}
              className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded text-sm"
            >
              Print
            </button>
      </div>
        }
        </div>
}

       {/* Conditional Edit Form */}
       {showBrandForm &&   
       <SelectBrandItemDetails brands={brands} itemId ={item.item_id}/>
       
       }
       

      </div>
    );
  }


  