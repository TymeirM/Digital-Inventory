import { getConnection } from "./db";
import sql from "mssql"

export async function fetchTypes() {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`select * from Type`)
    
    return result.recordset;
    
  } catch (err) {
    console.error('Error fetching types from DB', err);
    throw new Error('Failed to fetch types from database');
  }
}

export async function fetchBrands() {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`select * from brand`)

    return result.recordset;
  } catch (err) {
    console.error('Error fetching brands from DB', err);
    throw new Error('Failed to fetch brands from database')
  }
}

export async function fetchUsers() {
 try {
    const pool = await getConnection();
    const result = await pool.request().query(`select * from users ORDER BY user_id DESC`)

    return result.recordset;
  } catch (err) {
    console.error('Error fetching users from DB', err);
    throw new Error('Failed to fetch users from database')
  }
}

export async function fetchUsersbyEmail(email: any) {
  try {
     const pool = await getConnection();
     const result = await pool.request()
     .input("email",sql.VarChar,email)
     .query(`select * from users
            where email = @email `)
 
     return result.recordset;
   } catch (err) {
     console.error('Error fetching users from DB', err);
     throw new Error('Failed to fetch users by email from database')
   }
 }
 
 export async function fetchUsersbyId(userId: any) {
  try {
     const pool = await getConnection();
     const result = await pool.request()
     .input("user_id",sql.VarChar,userId)
     .query(`select * from users
            where user_id = @user_id`)
 
     return result.recordset;
   } catch (err) {
     console.error('Error fetching users from DB', err);
     throw new Error('Failed to fetch users by user_id from database')
   }
 }

 

export async function fetchLocation() {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`select * from location`)

    return result.recordset;
  } catch (err) {
    console.error('Error fetching locations from DB', err);
    throw new Error('Failed to fetch locations from database')
  }
}

export async function fetchItems({
  query,
  filters,
}: {
  query?: string;
  filters?: { 
    brand?: string[];
    type?: string[];
    location?: string[];
  };
}) {

  if (!query && !filters)
    return [];

  const searchTerm = `%${query}%`;

  const pool = await getConnection();
  
const request  = await pool  .request().input("searchTerm", sql.VarChar, `%${searchTerm}%`) 

//build sql dynamically
 let sqlQuery = `
    SELECT
      items.item_id,
      brand.name,
      Type.name,
      items.serial_number,
      items.description
    from items
      inner join brand on items.brand_id = brand.brand_id
      inner join Type on items.type_id = Type.type_id
      inner join location on items.location_id = location.location_id 
    WHERE
      1=1
      
  `;
if (query) {
  sqlQuery += `
    AND (
      brand.name COLLATE SQL_Latin1_General_CP1_CI_AS LIKE @searchTerm OR
      Type.name COLLATE SQL_Latin1_General_CP1_CI_AS LIKE @searchTerm OR
      items.serial_number LIKE @searchTerm OR
      items.description LIKE @searchTerm
    )
  `;
}

//add brand filter
if(filters?.brand && filters.brand.length > 0)
{
  const placeholders = filters.brand.map((_, i) => `@brand${i}`).join(", ");
  sqlQuery += ` and items.brand_id in (${placeholders})`;
  filters.brand.forEach((id,i) =>{
    request.input(`brand${i}`,sql.VarChar, id);
  })
}

//add type filter
if(filters?.type && filters.type.length > 0)
{
  const placeholders = filters.type.map((_, i) => `@type${i}`).join(", ");
  sqlQuery += ` and items.type_id in (${placeholders})`;
  filters.type.forEach((id,i) =>{
    request.input(`type${i}`,sql.VarChar, id);
  })
}

//add brand filter
if(filters?.location && filters.location.length > 0)
{
  const placeholders = filters.location.map((_, i) => `@location${i}`).join(", ");
  sqlQuery += ` and items.location_id in (${placeholders})`;
  filters.location.forEach((id,i) =>{
    request.input(`location${i}`,sql.VarChar, id);
  })
}

  const result = await request.query(sqlQuery)
  return result.recordset;
}

export async function fetchFilters()
{
    try{
      const pool = await getConnection()
      const [brands, types, locations] = await Promise.all([
      pool.request().query('SELECT brand_id, name FROM brand'),
      pool.request().query('SELECT type_id, name FROM Type'),
      pool.request().query('SELECT location_id, building, address FROM location'),
  ]);

    return{
      brands: brands.recordset,
      types: types.recordset,
      locations: locations.recordset
      }
  }
    catch (err) {
    console.error('Error fetching filters from DB', err);
    throw new Error('Failed to fetch filters from database')
    }


}

export async function fetchTypebyBrand(brandId: number) {
  try {
    
    const pool = await getConnection();
    const result = await pool.request()
    .input("brand_id",sql.Int,brandId)
    .query(`select t.type_id, t.name
           from Type t
           join brand_type bt 
           on t.type_id = bt.type_id 
           where brand_id = @brand_id `)
    
    return result.recordset;
    
  } catch (err) {
    console.error('Error fetching types from DB', err);
    throw new Error('Failed to fetch types from database');
  }
}

export async function fetchItemById(itemId: number)
{  try {
    
    const pool = await getConnection();
    const result = await pool.request()
    .input("item_id",sql.Int,itemId)
    .query(`select
              items.item_id,
              items.serial_number,
              items.description,
              items.asset_tag,
              items.Image,
              brand.name,
              Type.name,
              location.address,
              location.building,
              location.department,
              location.room,
              location.shelf,
              users.first_name,
              users.last_name
       from items
      inner join brand on items.brand_id = brand.brand_id
      inner join Type on items.type_id = Type.type_id
      inner join location on items.location_id = location.location_id 
      inner join users on items.user_id = users.user_id 
      where 
      item_id = @item_id`)
    
      
    return result.recordset;
    
  } catch (err) {
    console.error('Error fetching item data from DB', err);
    throw new Error('Failed to fetch item data from database');
  }

}

export async function fetchItembyUserID(user_id: number)
{  try {
      
    const pool = await getConnection();
    const result = await pool.request()
    .input("user_id",sql.Int,user_id)
    .query(`select
              items.item_id,
              items.serial_number,
              items.description,
              items.asset_tag,
              brand.name,
              Type.name,
              location.address,
              location.building,
              location.department,
              location.room,
              location.shelf,
              users.first_name,
              users.last_name
       from items
      inner join brand on items.brand_id = brand.brand_id
      inner join Type on items.type_id = Type.type_id
      inner join location on items.location_id = location.location_id 
      inner join users on items.user_id = users.user_id 
      where 
      items.user_id  = @user_id`)
    console.log("Item fetched: ", result.recordset);
    return result.recordset;
    
  } catch (err) {
    console.error('Error fetching item data from DB', err);
    throw new Error('Failed to fetch item data from database');
  }

}

export async function fetchLog() {
  const pool = await getConnection();
  const result = await pool.request().query(`
    SELECT TOP 100
      l.log_id,
      l.user_id,
      u.first_name,
      u.last_name,
      l.action,
      l.target_category,
      l.target_id,
      l.details,
      l.created_at
    FROM [log] AS l
    LEFT JOIN [users] AS u 
      ON l.user_id = u.user_id
    ORDER BY l.created_at DESC;
  `);
  return result.recordset;
  }

  
/*export async function change_password(password_: number)
{  try {
    
    const pool = await getConnection();
    const result = await pool.request()
    .input("user_id",sql.Int,user_id)
    .query(`select
              items.item_id,
              items.serial_number,
              items.description,
              items.asset_tag,
              brand.name,
              Type.name,
              location.address,
              location.building,
              location.department,
              location.room,
              location.shelf,
              users.first_name,
              users.last_name
       from items
      inner join brand on items.brand_id = brand.brand_id
      inner join Type on items.type_id = Type.type_id
      inner join location on items.location_id = location.location_id 
      inner join users on items.user_id = users.user_id 
      where 
      items.user_id  = @user_id`)
    
    return result.recordset;
    
  } catch (err) {
    console.error('Error fetching item data from DB', err);
    throw new Error('Failed to fetch item data from database');
  }

}
*/


    
  


    
  



    
  


    
  

