const oracledb = require("oracledb");

const dbConfig = {
  user: "scott",
  password: "tiger",
  connectString: "127.0.0.1:1521/XE",
};

async function getConnection() {
  return await oracledb.getConnection(dbConfig);
}

module.exports = { getConnection };
