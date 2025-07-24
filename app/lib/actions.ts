"use server"

import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";
import sql from "mssql"
import { getConnection } from "./db";

const pool = await getConnection()

export async function addItem(formData: any)
{
    console.log(formData)
    const rawFormData = {
        brandId: JSON.parse(formData.brandId)[0],
        typeId: JSON.parse(formData.typeId)[0],
        serialNumber: formData.serialNumber,
        assetTag: formData.assetTag,
        description: formData.description,
        userId: JSON.parse(formData.userId)[0],
        locationId: JSON.parse(formData.locationId)[0],
        
    }
    console.log(rawFormData);
// Insert new item
    await pool
        .request()
        .input("type_id", sql.Int, rawFormData.typeId)
        .input("brand_id", sql.Int, rawFormData.brandId)
        .input("serial_number", sql.VarChar, rawFormData.serialNumber)
        .input("asset_tag", sql.VarChar, rawFormData.assetTag)
        .input("user_id", sql.Int, rawFormData.userId)
        .input("location_id", sql.Int, rawFormData.locationId)
        .input("description", sql.Text, rawFormData.description)
        .query("INSERT INTO dbo.items (type_id, brand_id, serial_number, asset_tag, user_id, location_id, description) VALUES (@type_id, @brand_id, @serial_number, @asset_tag, @user_id, @location_id, @description)");

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
export async function addBrandType(formData: FormData)
{
    const rawFormData = {
        brandName: formData.get("brandName"),
        //list of type ids from type checkbox
        selectedTypeIds: formData.getAll("typeNames").map((id) => Number(id)),
        
    }
    console.log(rawFormData);

    
    // Insert new brand and get new brand's id
  const brandInsert = await pool
  .request()
  .input("name", sql.VarChar, rawFormData.brandName)
  .query("INSERT INTO dbo.brand (name) output inserted.brand_id VALUES (@name)");

  //parse the brand id from the sql insert return statement
  const brandId = brandInsert.recordset[0].brand_id
  console.log(brandId)

  //insert into brand_type table for each selected type_id
    for (const typeId of rawFormData.selectedTypeIds)
    {
        await pool
        .request()
        .input("brand_id",sql.Int, brandId)
        .input("type_id",sql.Int, typeId)
        .query("insert into dbo.brand_type (brand_id, type_id) values(@brand_id,@type_id)")
    }

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}

export async function addLocation(formData: FormData)
{
    const rawFormData = {
        addressID: formData.get("address"),
        building: formData.get("building"),
        department: formData.get("department"),
        room: formData.get("room"),
        shelf: formData.get("shelf"),
    }
    console.log(rawFormData);
    // Insert new location
    await pool
        .request()
        .input("address", sql.VarChar, rawFormData.addressID)
        .input("building", sql.VarChar, rawFormData.building)
        .input("department", sql.VarChar, rawFormData.department)
        .input("room", sql.VarChar, rawFormData.room)
        .input("shelf", sql.VarChar, rawFormData.shelf)
        .query("INSERT INTO dbo.location (address, building, department, room, shelf) VALUES (@address, @building, @department, @room, @shelf)");

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}

export async function addType(formData: FormData)
{
    const rawFormData = {
        typeId: formData.get("typeId"),
        
    }
    console.log(rawFormData);

     // Insert new type
  await pool
    .request()
    .input("name", sql.VarChar, rawFormData.typeId)
    .query("INSERT INTO dbo.Type (name) VALUES (@name)");



    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
 
// ...
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}