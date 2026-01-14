require("dotenv").config();
const { authenticateDB, sequelize } = require("./config/db");
require("./models/todo.model");
require("./models")
const cors = require('cors')
const express = require("express");
const app = express();
const {tokenVerify} = require('./middlewares/auth.middleware')
app.use(express.json());
app.use(cors())
const PORT = process.env.PORT || 5000;
app.use("/api/user", require("./routes/user.routes"));
app.use(tokenVerify);
app.use("/api/todos" ,require("./routes/todo.routes"));

const startServer = async () => {
  await authenticateDB();
  await sequelize.sync();

  // console.log("models synced with database");

  app.listen(PORT, () => `Server running on port ${PORT} 🔥`);
};

startServer();
