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