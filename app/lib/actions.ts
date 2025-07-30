"use server"

import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";
import sql from "mssql"
import { getConnection } from "./db";
import { signIn } from '../../auth';
import { AuthError } from 'next-auth';
import bcrypt from 'bcrypt';
import { fetchUsersbyEmail } from "./data";
 import { auth } from '@/auth';

 
const pool = await getConnection()

export async function addItem(formData: any, userId: any)
{
   
    const rawFormData = {
        brandId: JSON.parse(formData.brandId)[0],
        typeId: JSON.parse(formData.typeId)[0],
        serialNumber: formData.serialNumber,
        assetTag: formData.assetTag,
        description: formData.description,
        userId: JSON.parse(formData.userId)[0],
        locationId: JSON.parse(formData.locationId)[0],
        
    }


// Insert the new item and return its ID
  const insertItemQuery = `
    INSERT INTO dbo.items (type_id, brand_id, serial_number, asset_tag, user_id, location_id, description)
    OUTPUT INSERTED.item_id
    VALUES (@type_id, @brand_id, @serial_number, @asset_tag, @user_id, @location_id, @description)
  `;
    const insertResult = await pool
        .request()
        .input("type_id", sql.Int, rawFormData.typeId)
        .input("brand_id", sql.Int, rawFormData.brandId)
        .input("serial_number", sql.VarChar, rawFormData.serialNumber)
        .input("asset_tag", sql.VarChar, rawFormData.assetTag)
        .input("user_id", sql.Int, rawFormData.userId)
        .input("location_id", sql.Int, rawFormData.locationId)
        .input("description", sql.Text, rawFormData.description)
        .query(insertItemQuery);

    const newItemId = insertResult .recordset[0].item_id

    //Log the creation in log table
  const logDetails = JSON.stringify({
    type_id: rawFormData.typeId,
    brand_id: rawFormData.brandId,
    serial_number: rawFormData.serialNumber,
    asset_tag: rawFormData.assetTag,
    user_id: rawFormData.userId,
    location_id: rawFormData.locationId,
    description: rawFormData.description,
  });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "CREATE Item")
    .input("target_category", sql.VarChar, "Item")
    .input("target_id", sql.Int, newItemId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}
export async function addBrandType(formData: any, userId: any)
{
    console.log(formData)
    const rawFormData = {
        brandName: formData.brandName,
        //list of type ids from type checkbox
        selectedTypeIds: formData.typeIds
    }
    if (!rawFormData.brandName) {
      return {"error": "Brand name is required."};
    }
    if (!rawFormData.selectedTypeIds || rawFormData.selectedTypeIds.length === 0) {
      return {"error": "At least one type must be selected."};
    }

    
    // Insert new brand and get new brand's id
  try {
  const brandInsert = await pool
  .request()
  .input("name", sql.VarChar, rawFormData.brandName)
  .query("INSERT INTO dbo.brand (name) output inserted.brand_id VALUES (@name)");

  //parse the brand id from the sql insert return statement
  const brandId = brandInsert.recordset[0].brand_id


  //insert into brand_type table for each selected type_id
    for (const typeId of rawFormData.selectedTypeIds)
    {
        await pool
        .request()
        .input("brand_id",sql.Int, brandId)
        .input("type_id",sql.Int, typeId)
        .query("insert into dbo.brand_type (brand_id, type_id) values(@brand_id,@type_id)")
    }

    //Log the creation in log table
  const logDetails = JSON.stringify({
    type_ids: rawFormData.selectedTypeIds,
    brand_id: brandId,
    brandName: rawFormData.brandName,
  });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "CREATE brand/type")
    .input("target_category", sql.VarChar, "brand/type")
    .input("target_id", sql.Int, brandId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
 } catch (err: any) {
    // Unique constraint error handling (SQL Server)
    if (err.message.includes("UNIQUE") || err.message.includes("duplicate key")) {
      return { message: `Brand "${rawFormData.brandName}" already exists.` };
    }

    console.error("Unexpected error in addBrandType:", err);
    return { message: 'Something went wrong. Please try again.' };
  }
}

export async function addLocation(formData: any)
{
    const rawFormData = {
        address: formData.address,
        building: formData.building,
        department: formData.department,
        room: formData.room,
        shelf: formData.shelf,
    }
   
    // Insert new location
    await pool
        .request()
        .input("address", sql.VarChar, rawFormData.address)
        .input("building", sql.VarChar, rawFormData.building)
        .input("department", sql.VarChar, rawFormData.department)
        .input("room", sql.VarChar, rawFormData.room)
        .input("shelf", sql.VarChar, rawFormData.shelf)
        .query("INSERT INTO dbo.location (address, building, department, room, shelf) VALUES (@address, @building, @department, @room, @shelf)");

    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}

export async function addType(formData: any)
{
    const rawFormData = {
        typeName: formData.typeName,
        
    }
    console.log(rawFormData);

     // Insert new type
  await pool
    .request()
    .input("name", sql.VarChar, rawFormData.typeName)
    .query("INSERT INTO dbo.Type (name) VALUES (@name)");



    revalidatePath("/navigation/home");
    redirect("/navigation/home")
}

export async function addUser(formData: FormData)
{
  const rawFormData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password").toString(),
   
  }

  const existing = await fetchUsersbyEmail(rawFormData.email);
    if (existing.length > 0) {
      return 'User already exists';
    }

    const hashedPassword = await bcrypt.hash(rawFormData.password, 10);
    await pool
    .request()
    .input("first_name", sql.VarChar, rawFormData.firstName)
    .input("last_name", sql.VarChar, rawFormData.lastName)
    .input("email", sql.VarChar, rawFormData.email)
    .input("password_hash", sql.VarChar, hashedPassword)
    .query("INSERT INTO dbo.users (first_Name,last_Name,email,password_hash) VALUES (@first_name, @last_name,@email,@password_hash)");
}

 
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
export async function EditItemById(formData:any, itemId: number) {

  console.log("forData inside action",formData)
  console.log("forData serial_number inside action",formData.serialNumber)


  const rawFormData = {
    typeId: JSON.parse(formData.typeId)[0],
    brandId: JSON.parse(formData.brandId)[0],
    serialNumber: formData.serialNumber,
    assetTag: formData.assetTag,
    userId: JSON.parse(formData.userId)[0],
    locationId: JSON.parse(formData.locationId)[0],
    description: formData.description,
  };

  await pool 
  .request()
 .input ("item_id", sql.Int, itemId)
  .input ("type_id", sql.Int, rawFormData.typeId)
  .input ("brand_id", sql.Int, rawFormData.brandId) 
  .input ("serial_number", sql.VarChar, rawFormData.serialNumber)
  .input ("asset_tag", sql.Int, rawFormData.assetTag)
  .input ("user_id", sql.Int, rawFormData.userId)
  .input ("location_id", sql.Int, rawFormData.locationId)
  .input ("description", sql.VarChar, rawFormData.description)
  .query("UPDATE dbo.items SET serial_number = @serial_number, asset_tag = @asset_tag, description = @description, location_id = @location_id, user_id = @user_id, type_id = @type_id, brand_id = @brand_id WHERE item_id = @item_id")

  revalidatePath(`/navigation/item-details/${itemId}`);
  redirect(`/navigation/item-details/${itemId}`)
}


export async function change_password(formData: any)
{
  const session = await auth();
  if (!session?.user?.email) throw new Error("Not authenticated");

  const password = formData.get("password")?.toString();
  if (!password || password.length < 6) throw new Error("Invalid password");

  const hashed = await bcrypt.hash(password, 10);

  const userArray = await fetchUsersbyEmail(session.user.email);
   const userId = userArray[0].user_id;

  await pool
    .request()
    .input("password_hash", sql.VarChar, hashed)
    .input("user_id", sql.Int, userId)
    .query("UPDATE dbo.users SET password_hash = @password_hash WHERE user_id = @user_id");
}

export async function deleteItemById(itemId: number) {
  await pool
    .request()
    .input("item_id", sql.Int, itemId)
    .query("DELETE FROM dbo.items WHERE item_id = @item_id");

  revalidatePath("/navigation/home");
  redirect("/navigation/home");
}
