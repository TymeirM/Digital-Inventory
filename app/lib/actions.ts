"use server"

import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";
import sql from "mssql"
import { getConnection } from "./db";

const pool = await getConnection()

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

     // Insert new type
  await pool
    .request()
    .input("name", sql.VarChar, rawFormData.typeId)
    .query("INSERT INTO dbo.Type (name) VALUES (@name)");

  // Insert new brand
  await pool
    .request()
    .input("name", sql.VarChar, rawFormData.brandId)
    .query("INSERT INTO dbo.brand (name) VALUES (@name)");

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
    