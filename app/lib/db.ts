import sql from "mssql"

const config = {
    server: process.env.DB_SERVER!,
    user: process.env.DB_USER!,
    password: process.env.DB_PASS!,
    database: process.env.DB_NAME!,
    port: 1433,

    options: {
    encrypt: true, // required for Azure and many modern setups
    trustServerCertificate: true // use true if using a self-signed cert or local dev
  }
}

let pool: sql.ConnectionPool;

export async function getConnection() {
  if (!pool) {
    pool = await sql.connect(config);
  }
  return pool;
}