const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false,
  }
);

const authenticateDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database authenticated successfully");
  } catch (error) {
    console.error("❌ Database authentication failed:", error.message);
  }
};

module.exports = { sequelize, authenticateDB };
