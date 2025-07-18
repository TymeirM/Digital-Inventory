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

