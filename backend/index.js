const express = require("express");
const oracledb = require("oracledb");
const cors = require("cors");
const systemRouter = require("./routes/system");
const equipmentRouter = require("./routes/equipment");
const serviceRouter = require("./routes/service");
const reportRouter = require("./routes/reports");
const billRouter = require("./routes/bills");

oracledb.initOracleClient({
  libDir: "C:\\oracle\\instantclient_23_9\\instantclient_23_9",
});

const app = express();
app.use(express.json());
app.use(cors());

// Use system routes
app.use("/systems", systemRouter);
app.use("/equipments", equipmentRouter);
app.use("/services", serviceRouter);
app.use("/reports", reportRouter);
app.use("/bills", billRouter);

app.listen(3000);
