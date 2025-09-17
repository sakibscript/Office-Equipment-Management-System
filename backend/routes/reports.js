const express = require("express");
const { getConnection } = require("../config/db");
const oracledb = require("oracledb");
const router = express.Router();

// ✅ Create Report
router.post("/", async (req, res) => {
  const { S_ID, Description, ReportDate } = req.body;

  if (!S_ID || !Description || !ReportDate) {
    return res.status(400).json({
      success: false,
      error: "S_ID, Description, and ReportDate are required",
    });
  }

  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `INSERT INTO Reports (R_ID, S_ID, Description, ReportDate)
       VALUES (report_seq.NEXTVAL, :S_ID, :Description, TO_DATE(:ReportDate,'YYYY-MM-DD'))`,
      { S_ID, Description, ReportDate },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Report created successfully" });
  } catch (err) {
    console.error("POST /reports error:", err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ List Reports
router.get("/", async (req, res) => {
  let connection;
  try {
    connection = await getConnection();

    const result = await connection.execute(
      `SELECT R_ID, S_ID, 
              DBMS_LOB.SUBSTR(Description, 4000, 1) AS Description,
              TO_CHAR(ReportDate,'YYYY-MM-DD') AS ReportDate
       FROM Reports
       ORDER BY ReportDate DESC`,
      {},
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    res.json({ success: true, reports: result.rows });
  } catch (err) {
    console.error("GET /reports error:", err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

module.exports = router;
