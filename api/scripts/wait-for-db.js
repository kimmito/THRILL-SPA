require('dotenv').config();

const { Pool } = require('pg');

const connectionString = process.env.DB_URI || process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DB_URI or DATABASE_URL must be set before waiting for PostgreSQL');
}

const pool = new Pool({
  connectionString,
  connectionTimeoutMillis: 1000,
});

const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

async function waitForDatabase() {
  const deadline = Date.now() + 60_000;
  let lastError;

  while (Date.now() < deadline) {
    try {
      const client = await pool.connect();
      client.release();
      console.log('PostgreSQL is ready.');
      return;
    } catch (error) {
      lastError = error;
      if (error && (error.code === '28P01' || error.code === '3D000')) {
        throw new Error(
          `PostgreSQL rejected the configured credentials or database name: ${error.message}. ` +
            'Check DB_USER, DB_PASSWORD, DB_NAME, and DB_URI in api/.env. ' +
            'Changing these values does not update an existing Docker volume.'
        );
      }
      await delay(1000);
    }
  }

  const reason = lastError instanceof Error ? lastError.message : String(lastError);
  throw new Error(`PostgreSQL did not become ready within 60 seconds. ${reason}`);
}

waitForDatabase()
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
