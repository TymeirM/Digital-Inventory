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

export async function fetchTypebyBrand(brandId: number) {
  try {
    console.log("brandId inside data.ts",brandId)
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
    const result = await pool.request().query(`select * from users`)

    return result.recordset;
  } catch (err) {
    console.error('Error fetching users from DB', err);
    throw new Error('Failed to fetch users from database')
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
  filters, // optional: for future checkbox filters
}: {
  query?: string;
  filters?: { [key: string]: string | boolean }; // optional, structure can change later
}) {
  const searchTerm = query ? `%${query}%` : "%%";
  const pool = await getConnection();
  
  const result = await pool
    .request()
    .input("searchTerm", sql.VarChar, searchTerm)
    .query(`
      SELECT *
      FROM items
      WHERE
        asset_tag LIKE @searchTerm OR
        serial_number LIKE @searchTerm OR
        description LIKE @searchTerm
    `);

  return result.recordset;
}