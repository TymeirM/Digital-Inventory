"use server"

import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";

export async function addItem(formData: FormData)
{
    const rawFormData = {
        typeId: formData.get("typeId"),
        brandId: formData.get("brandId"),
        sn: formData.get("s/n"),
        assetTag: formData.get("AssetTag"),
        userId: formData.get("userId"),
        locationId: formData.get("locationId"),
        
    }
    console.log(rawFormData);

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
export async function addBrandType(formData: FormData)
{
    const rawFormData = {
        typeId: formData.get("typeId"),
        brandId: formData.get("brandId"),  
    }
    console.log(rawFormData);

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
export async function addLocation(formData: FormData)
{
    const rawFormData = {
        addressID: formData.get("addressID"),
        building: formData.get("building"),
        department: formData.get("department"),
        room: formData.get("room"),
        shelf: formData.get("shelf"),
    }
    console.log(rawFormData);

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
    