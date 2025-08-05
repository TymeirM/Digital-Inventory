"use server"

import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";
import sql from "mssql"
import { getConnection } from "./db";
import { signIn } from '../../auth';
import { AuthError } from 'next-auth';
import bcrypt from 'bcrypt';
import { fetchUsersbyEmail, fetchItemById, fetchTypebyBrand, fetchUsersbyId } from "./data";
 import { auth } from '@/auth';

 // add item functions
const pool = await getConnection()

export async function addItem(formData: any, userId: number) {


  const rawFormData = {
    brandId: JSON.parse(formData.brandId)[0],
    brandName: JSON.parse(formData.brandId)[1],
    typeId: JSON.parse(formData.typeId)[0],
    typeName: JSON.parse(formData.typeId)[1],
    serialNumber: formData.serialNumber,
    assetTag: formData.assetTag,
    description: formData.description,
    userId: JSON.parse(formData.userId)[0],
    userName: JSON.parse(formData.userId)[1],
    locationId: JSON.parse(formData.locationId)[0],
    locationName: JSON.parse(formData.locationId)[1],
  };

  try {
    //  Check for existing serial number
    const serialCheck = await pool
      .request()
      .input("serial_number", sql.VarChar, rawFormData.serialNumber)
      .query(`SELECT 1 FROM dbo.items WHERE serial_number = @serial_number`);

    if (serialCheck.recordset.length > 0) {
      return { error: "This item already exists." };
    }

    // Check for existing asset tag
    const assetTagCheck = await pool
      .request()
      .input("asset_tag", sql.VarChar, rawFormData.assetTag)
      .query(`SELECT 1 FROM dbo.items WHERE asset_tag = @asset_tag`);

    if (assetTagCheck.recordset.length > 0) {
      return { error: "This item already exists." };
    }

    //  Insert the new item
    const insertResult = await pool
      .request()
      .input("type_id", sql.Int, rawFormData.typeId)
      .input("brand_id", sql.Int, rawFormData.brandId)
      .input("serial_number", sql.VarChar, rawFormData.serialNumber)
      .input("asset_tag", sql.VarChar, rawFormData.assetTag)
      .input("user_id", sql.Int, rawFormData.userId)
      .input("location_id", sql.Int, rawFormData.locationId)
      .input("description", sql.Text, rawFormData.description)
      .query(`
        INSERT INTO dbo.items 
        (type_id, brand_id, serial_number, asset_tag, user_id, location_id, description)
        OUTPUT INSERTED.item_id
        VALUES (@type_id, @brand_id, @serial_number, @asset_tag, @user_id, @location_id, @description)
      `);

    const newItemId = insertResult.recordset[0].item_id;

    const logDetails = JSON.stringify({
      Brand: rawFormData.brandName,
      Type: rawFormData.typeName,
      Serial_number: rawFormData.serialNumber,
      Asset_tag: rawFormData.assetTag,
      Assigned_to: rawFormData.userName,
      Location: rawFormData.locationName,
      Description: rawFormData.description,
    });

    await pool
      .request()
      .input("user_id", sql.Int, userId)
      .input("action", sql.VarChar, "CREATE")
      .input("target_category", sql.VarChar, "Item")
      .input("target_id", sql.Int, newItemId)
      .input("details", sql.NVarChar(sql.MAX), logDetails)
      .query(`
        INSERT INTO log (user_id, action, target_category, target_id, details)
        VALUES (@user_id, @action, @target_category, @target_id, @details)
      `);

  } catch (err: any) {
    console.error("Unexpected error inserting item:", err);
    return { error: "Unexpected error. Please try again." };
  }
}

// Brand/Type functions
export async function addBrandType(formData: any, userId: any) {
  const rawFormData = {
    brandName: formData.brandName,
    selectedTypeIds: formData.typeIds,
  };

  if (!rawFormData.brandName) {
    return { error: "Brand name is required." };
  }

  if (!rawFormData.selectedTypeIds || rawFormData.selectedTypeIds.length === 0) {
    return { error: "At least one type must be selected." };
  }

  try {
    // 🔹 Check if brand already exists
    const existingBrandResult = await pool
      .request()
      .input("name", sql.VarChar, rawFormData.brandName)
      .query("SELECT brand_id FROM dbo.brand WHERE name = @name");

    let brandId: number;

    if (existingBrandResult.recordset.length > 0) {
      // 🔹 Brand already exists — check for duplicate brand/type
      brandId = existingBrandResult.recordset[0].brand_id;

      const typeIdList = rawFormData.selectedTypeIds.map((id: string) => parseInt(id))
  .join(",");
      const existingCombo = await pool
        .request()
        .query(`
          SELECT type_id FROM dbo.brand_type
          WHERE brand_id = ${brandId}
          AND type_id IN (${typeIdList})
        `);

      if (existingCombo.recordset.length > 0) {
        return { error: "This brand/type combination already exists." };
      }

    } else {
      // 🔹 Brand doesn't exist — insert new brand
      const brandInsert = await pool
        .request()
        .input("name", sql.VarChar, rawFormData.brandName)
        .query("INSERT INTO dbo.brand (name) OUTPUT inserted.brand_id VALUES (@name)");

      brandId = brandInsert.recordset[0].brand_id;
    }

    // 🔹 Insert into brand_type table
    for (const typeId of rawFormData.selectedTypeIds) {
      await pool
        .request()
        .input("brand_id", sql.Int, brandId)
        .input("type_id", sql.Int, typeId)
        .query("INSERT INTO dbo.brand_type (brand_id, type_id) VALUES (@brand_id, @type_id)");
    }

    // 🔹 Fetch type names
    const typeNamesResult = await pool
      .request()
      .query(`
        SELECT name FROM dbo.Type
        WHERE type_id IN (${rawFormData.selectedTypeIds.join(",")})
      `);

    const typeNames = typeNamesResult.recordset.map((row) => row.name);

    // Log action
    const logDetails = JSON.stringify({
      Brand: rawFormData.brandName,
      Types: typeNames,
    });

    await pool
      .request()
      .input("user_id", sql.Int, userId)
      .input("action", sql.VarChar, "CREATE")
      .input("target_category", sql.VarChar, "brand/type")
      .input("target_id", sql.Int, brandId)
      .input("details", sql.NVarChar(sql.MAX), logDetails)
      .query(`
        INSERT INTO log (user_id, action, target_category, target_id, details)
        VALUES (@user_id, @action, @target_category, @target_id, @details)
      `);

  
    return { success: true };

  } catch (err: any) {
    console.error("Unexpected error in addBrandType:", err);
    return { error: "Something went wrong. Please try again." };
  }
}
// Location functions
export async function addLocation(formData: any, userId: any) {
  const rawFormData = {
    address: formData.address,
    building: formData.building,
    department: formData.department,
    room: formData.room,
    shelf: formData.shelf,
  };

  try {
    // Insert new location
    const locationInsert = await pool
      .request()
      .input("address", sql.VarChar, rawFormData.address)
      .input("building", sql.VarChar, rawFormData.building)
      .input("department", sql.VarChar, rawFormData.department)
      .input("room", sql.VarChar, rawFormData.room)
      .input("shelf", sql.VarChar, rawFormData.shelf)
      .query(
        `INSERT INTO dbo.location (address, building, department, room, shelf)
         OUTPUT inserted.location_id
         VALUES (@address, @building, @department, @room, @shelf)`
      );

    const location_id = locationInsert.recordset[0].location_id;

    const logDetails = JSON.stringify({
      Address: rawFormData.address,
      Building: rawFormData.building,
      Department: rawFormData.department,
      Room: rawFormData.room,
      Shelf: rawFormData.shelf,
    });

    await pool
      .request()
      .input("user_id", sql.Int, userId)
      .input("action", sql.VarChar, "CREATE")
      .input("target_category", sql.VarChar, "location")
      .input("target_id", sql.Int, location_id)
      .input("details", sql.NVarChar(sql.MAX), logDetails)
      .query(
        `INSERT INTO log (user_id, action, target_category, target_id, details)
         VALUES (@user_id, @action, @target_category, @target_id, @details)`
      );

   
  } catch (err: any) {
    if (err.message.includes("UNIQUE") || err.message.includes("duplicate key")) {
      return { error: "Location already exists." };
    }

    console.error("Unexpected error in addLocation:", err);
    return { error: "Location already exists." };
  }
}

export async function addType(formData: any, userId: number) {
  const rawFormData = {
    typeName: formData.typeName,
  };

  if (!rawFormData.typeName) {
    return { error: "Type name is required." };
  }

  try {
    // Attempt insert
    const typeInsert = await pool
      .request()
      .input("name", sql.VarChar, rawFormData.typeName)
      .query("INSERT INTO dbo.Type (name) output inserted.type_id VALUES (@name)");

    const typeId = typeInsert.recordset[0].type_id;

    // Log action
    const logDetails = JSON.stringify({
      Type: rawFormData.typeName,
    });

    await pool
      .request()
      .input("user_id", sql.Int, userId)
      .input("action", sql.VarChar, "CREATE")
      .input("target_category", sql.VarChar, "type")
      .input("target_id", sql.Int, typeId)
      .input("details", sql.NVarChar(sql.MAX), logDetails)
      .query(`
        INSERT INTO log (user_id, action, target_category, target_id, details)
        VALUES (@user_id, @action, @target_category, @target_id, @details)
      `);

 
    

  } catch (err: any) {
    // Check for SQL Server unique constraint violation
    if (err.message.includes("UNIQUE") || err.message.includes("duplicate key")) {
      return { error: "Type already exists." };
    }

    console.error("Unexpected error in addType:", err);
    return { error: "Something went wrong. Please try again." };
  }

  
}

export async function addUser(formData: FormData)
{
  const rawFormData = {
  firstName: formData.get("firstName") as string | null,
  lastName: formData.get("lastName") as string | null,
  email: formData.get("email") as string | null,
  password: formData.get("password") as string | null,
   
  }

  const existing = await fetchUsersbyEmail(rawFormData.email);
    if (existing.length > 0) {
      return 'User already exists';
    }

    if (!rawFormData.password) {
  throw new Error("Password is required");
}

    const hashedPassword = await bcrypt.hash(rawFormData.password, 10);
    const userInserted = await pool
    .request()
    .input("first_name", sql.VarChar, rawFormData.firstName)
    .input("last_name", sql.VarChar, rawFormData.lastName)
    .input("email", sql.VarChar, rawFormData.email)
    .input("password_hash", sql.VarChar, hashedPassword)
    .query("INSERT INTO dbo.users (first_Name,last_Name,email,password_hash) output inserted.user_id VALUES (@first_name, @last_name,@email,@password_hash)");

    const userId = userInserted.recordset[0].user_id

    const logDetails = JSON.stringify({
      Name: `${rawFormData.firstName} ${rawFormData.lastName}`
    });

    await pool
      .request()
      .input("user_id", sql.Int, userId) // logged-in user who performed the action
      .input("action", sql.VarChar, "CREATE")
      .input("target_category", sql.VarChar, "account")
      .input("target_id", sql.Int, userId)
      .input("details", sql.NVarChar(sql.MAX), logDetails)
      .query(`
        INSERT INTO log (user_id, action, target_category, target_id, details)
        VALUES (@user_id, @action, @target_category, @target_id, @details)
      `);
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
export async function EditItemById(formData:any, itemId: number, userId: any) {


//updated data
  const rawFormData = {
    brandId: JSON.parse(formData.brandId)[0],
    brandName: JSON.parse(formData.brandId)[1],
    typeId: JSON.parse(formData.typeId)[0],
    typeName: JSON.parse(formData.typeId)[1],
    serialNumber: formData.serialNumber,
    assetTag: formData.assetTag,
    description: formData.description,
    userId: JSON.parse(formData.userId)[0],
    userName: JSON.parse(formData.userId)[1],
    locationId: JSON.parse(formData.locationId)[0],
    locationName: JSON.parse(formData.locationId)[1], // could combine address/room if you want
  };

  //fetch current item to log old values
  const oldItemResult = await fetchItemById(itemId)

  const oldItem = oldItemResult[0];

  //update item in database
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

  //log changes
  const oldValuesReadable = [
    ["serial_number", oldItem.serialNumber],
    ["asset_tag", oldItem.assetTag],
    ["description", oldItem.description],
    ["location", oldItem.address],  // human-readable location
    ["userName", oldItem.first_Name], // consider full name later
    ["typeName", oldItem.name[1]],
    ["brandName", oldItem.name[0]],
  ];
  
  const newValuesReadable = [
    ["serial_number", rawFormData.serialNumber],
    ["asset_tag", rawFormData.assetTag],
    ["description", rawFormData.description],
    ["location", rawFormData.locationName],
    ["userName", rawFormData.userName],
    ["typeName", rawFormData.typeName],
    ["brandName", rawFormData.brandName],
  ];
  
  // Convert arrays to objects for easier comparison
  const oldValues = Object.fromEntries(oldValuesReadable);
  const newValues = Object.fromEntries(newValuesReadable);
  
  // Determine which fields changed
  const changedFields: string[] = [];
  Object.keys(newValues).forEach((field) => {
    if (oldValues[field] !== newValues[field]) {
      changedFields.push(field);
    }
  });
  
  const logDetails = JSON.stringify({
    //changed_fields: changedFields,
    old_values: oldValues,
    new_values: newValues
  });
  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "EDIT")
    .input("target_category", sql.VarChar, "item")
    .input("target_id", sql.Int, itemId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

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

export async function Admin_change_password(userId: any, password: string) {


  const user =  await fetchUsersbyId(userId)
  const hashed = await bcrypt.hash(password, 10);

  await pool
    .request()
    .input("password_hash", sql.VarChar, hashed)
    .input("user_id", sql.Int, userId)
    .query("UPDATE dbo.users SET password_hash = @password_hash WHERE user_id = @user_id");

    const logDetails = JSON.stringify({
      Name: `${user[0].firstName} ${user[0].lastName} changed password`
    });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "EDIT")
    .input("target_category", sql.VarChar, "user")
    .input("target_id", sql.Int, userId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);
}


export async function change_perms(userId: number,user:any, newPermission: string) {
  try {
    await pool
      .request()
      .input("permissions", sql.VarChar, newPermission)
      .input("user_id", sql.Int, userId)
      .query("UPDATE dbo.users SET permissions = @permissions WHERE user_id = @user_id");

      const logDetails = JSON.stringify({
      Name: `${user.first_name} ${user.last_name} changed permissions to ${newPermission}`
    });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "EDIT")
    .input("target_category", sql.VarChar, "user")
    .input("target_id", sql.Int, userId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);
  } catch (error) {
    console.error("Error updating permissions:", error);
    throw error;
  }
}


export async function deleteItemById(itemId: number,userId: any) {

    //fetch current item to log delete values
    const deleteItemResult = await fetchItemById(itemId)

    const deletedItem = deleteItemResult[0];
  await pool
    .request()
    .input("item_id", sql.Int, itemId)
    .query("DELETE FROM dbo.items WHERE item_id = @item_id");

   

     // 🔹 Log with human-readable names instead of IDs
  const logDetails = JSON.stringify({
    Brand: deletedItem.name[0],
    Type: deletedItem.name[1],
    Serial_number: deletedItem.serial_number,
    Asset_tag: deletedItem.asset_tag,
    Assigned_to: deletedItem.first_name,
    Location: deletedItem.address,
    Description: deletedItem.description,
  });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user performing the action
    .input("action", sql.VarChar, "DELETE")
    .input("target_category", sql.VarChar, "Item")
    .input("target_id", sql.Int, itemId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

  revalidatePath("/navigation/home");
  redirect("/navigation/home");
}


export async function addItemImage(itemId: number,userId: any, imageName: any) {

    
  await pool
    .request()
    .input("item_id", sql.Int, itemId)
    .input("Image", sql.VarChar, imageName)
    .query("update dbo.items set Image =@Image  WHERE item_id = @item_id");

     // Log with human-readable names instead of IDs
  const logDetails = JSON.stringify({
    Image: imageName
  });

  await pool
    .request()
    .input("user_id", sql.Int, userId) 
    .input("action", sql.VarChar, "ADD")
    .input("target_category", sql.VarChar, "Image")
    .input("target_id", sql.Int, itemId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

 
}

export async function EditBrandById(formData:any, userId: any) {

  
// 1. Validate input
const rawFormData = {
  brandId: formData.brandId,
  brandName: formData.brandName,
  typeIds: formData.typeIds,
  typeNames: formData.typeNames
};

if (!rawFormData.brandName) {
  return { error: "Brand name is required." };
}
if (!rawFormData.typeNames || rawFormData.typeNames.length === 0) {
  return { error: "At least one type must be selected." };
}

// 2. Fetch current types for logging old values
const oldTypeResult = await fetchTypebyBrand(rawFormData.brandId);

const oldTypeNames = oldTypeResult.map((row: any) => row.name);

// 3. Remove all existing type mappings for this brand
await pool
  .request()
  .input("brand_id", sql.Int, rawFormData.brandId)
  .query("DELETE FROM dbo.brand_type WHERE brand_id = @brand_id");

// 4. Insert new type mappings
for (const typeId of rawFormData.typeIds) {
  await pool
    .request()
    .input("brand_id", sql.Int, rawFormData.brandId)
    .input("type_id", sql.Int, typeId)
    .query(
      "INSERT INTO dbo.brand_type (brand_id, type_id) VALUES (@brand_id, @type_id)"
    );
}
    //const oldtypeNames = oldType.map((row) => row.name);

  
  //log changes
    // 6. Determine changes
    const oldValues = {
      Brand: rawFormData.brandName, // Brand name usually doesn't change in this function
      Types: oldTypeNames.join(", "),
    };
  
    const newValues = {
      Brand: rawFormData.brandName,
      Types: rawFormData.typeNames.join(", "),
    };
  
  

  
  // Find changed fields
  const changedFields: string[] = [];
  Object.keys(newValues).forEach((field) => {
     if ((oldValues as any)[field] !== (newValues as any)[field]) {
      changedFields.push(field);
    }
  });

  // 7. Insert log into DB
  
  const logDetails = JSON.stringify({
    //changed_fields: changedFields,
    old_values: oldValues,
    new_values: newValues
  });
  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user who performed the action
    .input("action", sql.VarChar, "EDIT")
    .input("target_category", sql.VarChar, "Brand/Type")
    .input("target_id", sql.Int, rawFormData.brandId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);
  
  revalidatePath("/navigation/home");
  redirect("/navigation/home");
}


export async function deleteBrandById(brandId: number,brandName: string, userId: any) {

    //fetch current item to log delete values
    
  await pool
    .request()
    .input("brand_id", sql.Int, brandId)
    .query("DELETE FROM dbo.brand_type WHERE brand_id = @brand_id");

    
  await pool  
    .request()
    .input("brand_id", sql.Int, brandId)
    .query("DELETE FROM dbo.brand WHERE brand_id = @brand_id");

   

     // 🔹 Log with human-readable names instead of IDs
  const logDetails = JSON.stringify({
    Brand: brandName,
    
  });

  await pool
    .request()
    .input("user_id", sql.Int, userId) // logged-in user performing the action
    .input("action", sql.VarChar, "DELETE")
    .input("target_category", sql.VarChar, "Brand")
    .input("target_id", sql.Int, brandId)
    .input("details", sql.NVarChar(sql.MAX), logDetails)
    .query(`
      INSERT INTO log (user_id, action, target_category, target_id, details)
      VALUES (@user_id, @action, @target_category, @target_id, @details)
    `);

  revalidatePath("/navigation/home");
  redirect("/navigation/home");
}

