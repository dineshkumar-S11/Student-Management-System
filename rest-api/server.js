require('dotenv').config();
const app = require('./app');
const { verifyDatabase, pool } = require('./config/db');

const PORT = Number(process.env.PORT || 5001);

async function startServer() {
  try {
    const databaseInfo = await verifyDatabase();
    console.log(`MySQL connected: ${databaseInfo.database_name}`);
    console.log(`MySQL version: ${databaseInfo.mysql_version}`);

    const server = app.listen(PORT, () => {
      console.log(`Student Management REST API running at http://localhost:${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received. Shutting down...`);
      server.close(async () => {
        await pool.end();
        process.exit(0);
      });
    };
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Unable to start REST API. Check MySQL service and rest-api/.env.');
    console.error(error.message);
    await pool.end();
    process.exit(1);
  }
}

startServer();
