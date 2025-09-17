// const express = require("express");
// const router = express.Router();
// const db = require("../config/db"); // your Oracle DB config
// const oracledb = require("oracledb");

// // POST /systems/login
// router.post("/login", async (req, res) => {
//   const { systemEmail, password } = req.body;

//   if (!systemEmail || !password) {
//     return res
//       .status(400)
//       .json({ success: false, message: "Email and password required" });
//   }

//   let connection;
//   try {
//     connection = await db.getConnection();
//     const result = await connection.execute(
//       `SELECT S_ID, SystemName, SystemEmail, OfficeID
//    FROM System
//    WHERE LOWER(SystemEmail) = LOWER(:email)
//    AND SystemPassword = :pwd`,
//       { email: systemEmail, pwd: password }
//     );

//     if (result.rows.length === 0) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Invalid credentials" });
//     }

//     // login success
//     const [S_ID, SystemName, SystemEmail, OfficeID] = result.rows[0];
//     res.json({
//       success: true,
//       system: { S_ID, SystemName, SystemEmail, OfficeID },
//       message: "Login successful",
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const oracledb = require("oracledb");

// POST /systems/login
router.post("/login", async (req, res) => {
  const { systemEmail, password } = req.body;

  if (!systemEmail || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password required" });
  }

  let connection;
  try {
    connection = await db.getConnection();
    const result = await connection.execute(
      `SELECT S_ID, SystemName, SystemEmail, OfficeID
      FROM System
      WHERE LOWER(SystemEmail) = LOWER(:email)
      AND SystemPassword = :pwd`,
      { email: systemEmail, pwd: password }
    );

    if (result.rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    // Login success - use camelCase for keys in the response
    const [S_ID, SystemName, SystemEmail, OfficeID] = result.rows[0];
    res.json({
      success: true,
      system: {
        S_ID: S_ID,
        systemName: SystemName,
        systemEmail: SystemEmail,
        officeID: OfficeID,
      },
      message: "Login successful",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    if (connection) await connection.close();
  }
});

module.exports = router;
