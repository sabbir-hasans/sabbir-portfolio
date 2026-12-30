// "node tests/reset-database.js --create" gives the tests an empty schema. Playwright calls the default export at the end.
import pg from 'pg';

async function run(sql) {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query(sql);
  await client.end();
}

const DROP = 'DROP SCHEMA IF EXISTS portfolio_test CASCADE;';

export default () => run(DROP);

if (process.argv.includes('--create')) await run(`${DROP} CREATE SCHEMA portfolio_test`);
